// Penyimpanan Kota Seni. Utama: Supabase (rpc redis_pipe, gratis tanpa batas jumlah perintah).
// Cadangan: Upstash Redis REST kalau env Supabase belum diisi.
const SB = String(process.env.SUPABASE_URL || '').trim().replace(/\/$/, '');
const SBK = String(process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY || '').replace(/\s+/g, ''); // buang spasi/ganti baris nyasar
const UP = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const UPT = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

async function redis(cmds) {
  if (SB && SBK) {
    const h = { apikey: SBK, 'Content-Type': 'application/json' };
    if (!SBK.startsWith('sb_')) h.Authorization = 'Bearer ' + SBK; // kunci lama (JWT)
    const r = await fetch(SB + '/rest/v1/rpc/redis_pipe', { method: 'POST', headers: h, body: JSON.stringify({ cmds }) });
    if (!r.ok) throw new Error('db ' + r.status + ' ' + (await r.text()).slice(0, 80));
    return (await r.json()).map(x => x.result);
  }
  const r = await fetch(UP + '/pipeline', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + UPT, 'Content-Type': 'application/json' },
    body: JSON.stringify(cmds)
  });
  if (!r.ok) throw new Error('redis ' + r.status + (SB ? ' sbkey-kosong' : ' sburl-kosong'));
  return (await r.json()).map(x => x.result);
}
module.exports = { redis };
