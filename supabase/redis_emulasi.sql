-- Kota Seni: penyimpanan gaya Redis di atas Postgres (Supabase).
-- api/ memanggil rpc redis_pipe([[cmd,...],...]) dan dapat [{result}|{error}] seperti Upstash /pipeline.
create table if not exists public.kv (
  k text primary key,
  t char(1) not null,          -- s=string h=hash e=set l=list z=zset
  v jsonb not null,
  exp timestamptz
);
create index if not exists kv_exp on public.kv (exp) where exp is not null;
alter table public.kv enable row level security;
revoke all on public.kv from anon, authenticated;

create or replace function public.r_fmt(n numeric) returns text language sql immutable as $$
  select case when n = trunc(n) then trunc(n)::text
              else rtrim(rtrim(n::text, '0'), '.') end
$$;

create or replace function public.r_save(_k text, _t char, _v jsonb, _ex timestamptz) returns void
language plpgsql set search_path = public as $$
begin
  if (_t in ('h','e','z') and _v = '{}'::jsonb) or (_t = 'l' and jsonb_array_length(_v) = 0) then
    delete from kv where k = _k;
  else
    insert into kv (k, t, v, exp) values (_k, _t, _v, _ex)
    on conflict (k) do update set t = excluded.t, v = excluded.v, exp = excluded.exp;
  end if;
end $$;

-- batas skor: '-inf', '+inf', '(123' (eksklusif), '123'
create or replace function public.r_in(_s numeric, _lo text, _hi text) returns boolean
language plpgsql immutable as $$
declare lo numeric; hi numeric; lox boolean := false; hix boolean := false;
begin
  if left(_lo,1) = '(' then lox := true; _lo := substr(_lo,2); end if;
  if left(_hi,1) = '(' then hix := true; _hi := substr(_hi,2); end if;
  lo := case lower(_lo) when '-inf' then '-Infinity'::numeric when '+inf' then 'Infinity'::numeric when 'inf' then 'Infinity'::numeric else _lo::numeric end;
  hi := case lower(_hi) when '-inf' then '-Infinity'::numeric when '+inf' then 'Infinity'::numeric when 'inf' then 'Infinity'::numeric else _hi::numeric end;
  return (case when lox then _s > lo else _s >= lo end) and (case when hix then _s < hi else _s <= hi end);
end $$;

create or replace function public.r_one(a text[]) returns jsonb
language plpgsql set search_path = public as $$
declare
  c text := upper(a[1]);
  _k text := a[2];
  n int := coalesce(array_length(a, 1), 0);
  _t char(1); _v jsonb; _ex timestamptz; ada boolean;
  i int; cnt int := 0; res jsonb := '[]'::jsonb; num numeric; len int; s int; e int;
  nx boolean := false; xx boolean := false; getf boolean := false; gt boolean := false; lt boolean := false;
  keep boolean := false; newex timestamptz; old jsonb; f text; mem text[]; x record;
begin
  if c not in ('GET','MGET','EXISTS','HGET','HGETALL','HMGET','HEXISTS','HLEN','HKEYS','SMEMBERS','SISMEMBER',
               'SCARD','SINTER','LRANGE','LLEN','LINDEX','ZSCORE','ZREVRANK','ZREVRANGE','ZRANGEBYSCORE','PING') then
    perform pg_advisory_xact_lock(hashtext(_k));
  end if;
  select kv.t, kv.v, kv.exp into _t, _v, _ex from kv where kv.k = _k and (kv.exp is null or kv.exp > now());
  ada := found;
  if not ada then _ex := null; end if;

  -- cek tipe
  if ada and (
     (c in ('GET','INCR','INCRBY','DECRBY','DECR','GETDEL') and _t <> 's') or
     (c like 'H%' and _t <> 'h') or
     (c in ('SADD','SREM','SMEMBERS','SISMEMBER','SCARD') and _t <> 'e') or
     (c in ('LPUSH','RPUSH','LRANGE','LTRIM','LLEN','LINDEX','LREM') and _t <> 'l') or
     (c like 'Z%' and _t <> 'z')) then
    raise exception 'WRONGTYPE Operation against a key holding the wrong kind of value';
  end if;

  case c
  when 'PING' then return '"PONG"';
  -- ===== string =====
  when 'GET' then return case when ada then _v else 'null' end;
  when 'SET' then
    i := 4;
    while i <= n loop
      case upper(a[i])
        when 'NX' then nx := true; when 'XX' then xx := true; when 'GET' then getf := true;
        when 'KEEPTTL' then keep := true;
        when 'EX' then newex := now() + make_interval(secs => a[i+1]::numeric); i := i + 1;
        when 'PX' then newex := now() + make_interval(secs => a[i+1]::numeric / 1000); i := i + 1;
        else null;
      end case;
      i := i + 1;
    end loop;
    old := case when ada and _t = 's' then _v else 'null' end;
    if (nx and ada) or (xx and not ada) then return case when getf then old else 'null' end; end if;
    if keep then newex := _ex; end if;
    perform r_save(_k, 's', to_jsonb(a[3]), newex);
    return case when getf then old else '"OK"' end;
  when 'MGET' then
    for i in 2..n loop
      select kv.v into old from kv where kv.k = a[i] and kv.t = 's' and (kv.exp is null or kv.exp > now());
      res := res || jsonb_build_array(case when found then old else 'null'::jsonb end);
    end loop;
    return res;
  when 'INCR', 'INCRBY', 'DECR', 'DECRBY' then
    num := coalesce((_v #>> '{}')::numeric, 0);
    num := num + case c when 'INCR' then 1 when 'DECR' then -1 when 'INCRBY' then a[3]::numeric else -a[3]::numeric end;
    perform r_save(_k, 's', to_jsonb(num::bigint::text), _ex);
    return to_jsonb(num::bigint);
  when 'GETDEL' then
    if not ada then return 'null'; end if;
    delete from kv where k = _k; return _v;
  when 'DEL' then
    for i in 2..n loop
      if i > 2 then perform pg_advisory_xact_lock(hashtext(a[i])); end if;
      delete from kv where k = a[i] returning (exp is null or exp > now()) into getf;
      if found and getf then cnt := cnt + 1; end if;
    end loop;
    return to_jsonb(cnt);
  when 'EXISTS' then
    select count(*) into cnt from kv where k = any(a[2:n]) and (exp is null or exp > now());
    return to_jsonb(cnt);
  when 'EXPIRE' then
    if not ada then return '0'; end if;
    update kv set exp = now() + make_interval(secs => a[3]::numeric) where k = _k;
    return '1';
  -- ===== hash =====
  when 'HSET', 'HSETNX' then
    _v := coalesce(_v, '{}'::jsonb);
    if c = 'HSETNX' then
      if _v ? a[3] then return '0'; end if;
      perform r_save(_k, 'h', _v || jsonb_build_object(a[3], a[4]), _ex); return '1';
    end if;
    i := 3;
    while i < n loop
      if not _v ? a[i] then cnt := cnt + 1; end if;
      _v := _v || jsonb_build_object(a[i], a[i+1]); i := i + 2;
    end loop;
    perform r_save(_k, 'h', _v, _ex); return to_jsonb(cnt);
  when 'HGET' then return coalesce(_v -> a[3], 'null');
  when 'HGETALL' then
    if ada then for x in select key, value from jsonb_each(_v) loop res := res || jsonb_build_array(x.key, x.value); end loop; end if;
    return res;
  when 'HMGET' then
    for i in 3..n loop res := res || jsonb_build_array(coalesce(_v -> a[i], 'null'::jsonb)); end loop;
    return res;
  when 'HDEL' then
    if not ada then return '0'; end if;
    for i in 3..n loop if _v ? a[i] then cnt := cnt + 1; _v := _v - a[i]; end if; end loop;
    perform r_save(_k, 'h', _v, _ex); return to_jsonb(cnt);
  when 'HEXISTS' then return case when ada and _v ? a[3] then '1' else '0' end;
  when 'HLEN' then return to_jsonb(case when ada then (select count(*) from jsonb_object_keys(_v)) else 0 end);
  when 'HKEYS' then return case when ada then (select coalesce(jsonb_agg(key), '[]') from jsonb_object_keys(_v) key) else '[]' end;
  when 'HINCRBY' then
    _v := coalesce(_v, '{}'::jsonb);
    num := coalesce((_v ->> a[3])::numeric, 0) + a[4]::numeric;
    perform r_save(_k, 'h', _v || jsonb_build_object(a[3], num::bigint::text), _ex);
    return to_jsonb(num::bigint);
  -- ===== set =====
  when 'SADD' then
    _v := coalesce(_v, '{}'::jsonb);
    for i in 3..n loop if not _v ? a[i] then cnt := cnt + 1; _v := _v || jsonb_build_object(a[i], 1); end if; end loop;
    perform r_save(_k, 'e', _v, _ex); return to_jsonb(cnt);
  when 'SREM' then
    if not ada then return '0'; end if;
    for i in 3..n loop if _v ? a[i] then cnt := cnt + 1; _v := _v - a[i]; end if; end loop;
    perform r_save(_k, 'e', _v, _ex); return to_jsonb(cnt);
  when 'SMEMBERS' then return case when ada then (select coalesce(jsonb_agg(key), '[]') from jsonb_object_keys(_v) key) else '[]' end;
  when 'SISMEMBER' then return case when ada and _v ? a[3] then '1' else '0' end;
  when 'SCARD' then return to_jsonb(case when ada then (select count(*) from jsonb_object_keys(_v)) else 0 end);
  when 'SINTER' then
    if not ada then return '[]'; end if;
    mem := array(select jsonb_object_keys(_v));
    for i in 3..n loop
      select kv.v into old from kv where kv.k = a[i] and kv.t = 'e' and (kv.exp is null or kv.exp > now());
      if not found then return '[]'; end if;
      mem := array(select m from unnest(mem) m where old ? m);
    end loop;
    return to_jsonb(mem);
  -- ===== list =====
  when 'LPUSH', 'RPUSH' then
    _v := coalesce(_v, '[]'::jsonb);
    for i in 3..n loop
      if c = 'LPUSH' then _v := jsonb_build_array(a[i]) || _v; else _v := _v || jsonb_build_array(a[i]); end if;
    end loop;
    perform r_save(_k, 'l', _v, _ex); return to_jsonb(jsonb_array_length(_v));
  when 'LLEN' then return to_jsonb(case when ada then jsonb_array_length(_v) else 0 end);
  when 'LINDEX' then
    if not ada then return 'null'; end if;
    s := a[3]::int; if s < 0 then s := s + jsonb_array_length(_v); end if;
    return coalesce(_v -> s, 'null');
  when 'LRANGE', 'LTRIM' then
    if not ada then return case when c = 'LRANGE' then '[]'::jsonb else '"OK"'::jsonb end; end if;
    len := jsonb_array_length(_v); s := a[3]::int; e := a[4]::int;
    if s < 0 then s := s + len; end if; if e < 0 then e := e + len; end if;
    s := greatest(s, 0); e := least(e, len - 1);
    if s > e then res := '[]'; else
      select coalesce(jsonb_agg(el order by ix), '[]') into res
        from jsonb_array_elements(_v) with ordinality as q(el, ix) where ix - 1 between s and e;
    end if;
    if c = 'LRANGE' then return res; end if;
    perform r_save(_k, 'l', res, _ex); return '"OK"';
  when 'LREM' then
    if not ada then return '0'; end if;
    s := a[3]::int;
    if s < 0 then select jsonb_agg(el order by ix desc) into _v from jsonb_array_elements(_v) with ordinality q(el, ix); end if;
    for x in select el from jsonb_array_elements(_v) q(el) loop
      if x.el #>> '{}' = a[4] and (s = 0 or cnt < abs(s)) then cnt := cnt + 1;
      else res := res || jsonb_build_array(x.el); end if;
    end loop;
    if s < 0 then select coalesce(jsonb_agg(el order by ix desc), '[]') into res from jsonb_array_elements(res) with ordinality q(el, ix); end if;
    perform r_save(_k, 'l', res, _ex); return to_jsonb(cnt);
  -- ===== sorted set =====
  when 'ZADD' then
    _v := coalesce(_v, '{}'::jsonb); i := 3;
    while i <= n and upper(a[i]) in ('NX','XX','GT','LT','CH') loop
      case upper(a[i]) when 'NX' then nx := true; when 'XX' then xx := true; when 'GT' then gt := true; when 'LT' then lt := true; else null; end case;
      i := i + 1;
    end loop;
    while i < n loop
      num := a[i]::numeric; f := a[i+1];
      if _v ? f then
        if not nx and (not gt or num > (_v ->> f)::numeric) and (not lt or num < (_v ->> f)::numeric) then
          _v := _v || jsonb_build_object(f, num);
        end if;
      elsif not xx then
        _v := _v || jsonb_build_object(f, num); cnt := cnt + 1;
      end if;
      i := i + 2;
    end loop;
    perform r_save(_k, 'z', _v, _ex); return to_jsonb(cnt);
  when 'ZINCRBY' then
    _v := coalesce(_v, '{}'::jsonb);
    num := coalesce((_v ->> a[4])::numeric, 0) + a[3]::numeric;
    perform r_save(_k, 'z', _v || jsonb_build_object(a[4], num), _ex);
    return to_jsonb(r_fmt(num));
  when 'ZSCORE' then
    if not ada or not _v ? a[3] then return 'null'; end if;
    return to_jsonb(r_fmt((_v ->> a[3])::numeric));
  when 'ZREM' then
    if not ada then return '0'; end if;
    for i in 3..n loop if _v ? a[i] then cnt := cnt + 1; _v := _v - a[i]; end if; end loop;
    perform r_save(_k, 'z', _v, _ex); return to_jsonb(cnt);
  when 'ZREVRANK' then
    if not ada or not _v ? a[3] then return 'null'; end if;
    num := (_v ->> a[3])::numeric;
    select count(*) into cnt from jsonb_each_text(_v) q where q.value::numeric > num or (q.value::numeric = num and q.key > a[3]);
    return to_jsonb(cnt);
  when 'ZREVRANGE' then
    if not ada then return '[]'; end if;
    select count(*) into len from jsonb_object_keys(_v);
    s := a[3]::int; e := a[4]::int;
    if s < 0 then s := s + len; end if; if e < 0 then e := e + len; end if;
    s := greatest(s, 0); e := least(e, len - 1);
    if s > e then return '[]'; end if;
    for x in select q.key, q.value::numeric sc from jsonb_each_text(_v) q
             order by q.value::numeric desc, q.key desc offset s limit e - s + 1 loop
      res := res || jsonb_build_array(x.key);
      if n >= 5 and upper(a[5]) = 'WITHSCORES' then res := res || jsonb_build_array(r_fmt(x.sc)); end if;
    end loop;
    return res;
  when 'ZRANGEBYSCORE' then
    if not ada then return '[]'; end if;
    select coalesce(jsonb_agg(q.key order by q.value::numeric, q.key), '[]') into res
      from jsonb_each_text(_v) q where r_in(q.value::numeric, a[3], a[4]);
    return res;
  when 'ZREMRANGEBYSCORE' then
    if not ada then return '0'; end if;
    for x in select q.key from jsonb_each_text(_v) q where r_in(q.value::numeric, a[3], a[4]) loop
      _v := _v - x.key; cnt := cnt + 1;
    end loop;
    perform r_save(_k, 'z', _v, _ex); return to_jsonb(cnt);
  else
    raise exception 'ERR unknown command %', c;
  end case;
end $$;

create or replace function public.redis_pipe(cmds jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
declare hasil jsonb := '[]'::jsonb; c jsonb; a text[]; r jsonb;
begin
  if random() < 0.02 then delete from kv where exp < now(); end if;
  for c in select value from jsonb_array_elements(cmds) loop
    a := array(select jsonb_array_elements_text(c));
    begin
      r := jsonb_build_object('result', public.r_one(a));
    exception when others then
      r := jsonb_build_object('error', SQLERRM);
    end;
    hasil := hasil || jsonb_build_array(r);
  end loop;
  return hasil;
end $$;

revoke all on function public.redis_pipe(jsonb) from public, anon, authenticated;
revoke all on function public.r_one(text[]) from public, anon, authenticated;
revoke all on function public.r_save(text, char, jsonb, timestamptz) from public, anon, authenticated;
grant execute on function public.redis_pipe(jsonb) to service_role;
