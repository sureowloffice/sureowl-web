// Kota Seni — Akun warga: masuk, Koin Nada, EXP/level, absen beruntun, misi harian, papan teraktif, verifikasi KTW via DM
const crypto = require('crypto');

const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const ADMIN = process.env.ADMIN_KEY || '';

// misi harian: hadiah koin (EXP = koin yang didapat)
const MISI = {
  absen: { koin: 10, ket: 'Absen harian' },
  chat: { koin: 5, ket: 'Ngobrol di Pesan Warga', cek: 'chat' },
  radio: { koin: 5, ket: 'Dengerin Radio Kota' },
  koran: { koin: 3, ket: 'Baca Harian Kota Seni' },
  kartu: { koin: 3, ket: 'Buka Kartu Warga-mu' },
  ajak: { koin: 5, ket: 'Ajak teman pindah' },
  voting: { koin: 3, ket: 'Lihat voting gedung' }
};

const { redis } = require('../lib/db');

let wargaCache = { at: 0, set: null };
let onlineCache = { at: 0, body: null };
let mainOnCache = { at: 0, list: [] };
async function warga(host) {
  if (wargaCache.set && Date.now() - wargaCache.at < 60000) return wargaCache.set;
  const r = await fetch('https://' + host + '/warga.json?nc=' + Date.now());
  const d = await r.json();
  wargaCache = { at: Date.now(), set: new Set(d.warga.map(w => String(w.u).toLowerCase())), list: d.warga };
  return wargaCache.set;
}

const today = () => new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 10);
const yesterday = () => new Date(Date.now() + 7 * 36e5 - 864e5).toISOString().slice(0, 10);
// Lomba Kawasan: minggu dihitung Senin 00.00 – Minggu 23.59 WIB
const wkStart = (ms = Date.now()) => { const d = new Date(ms + 7 * 36e5); const dow = (d.getUTCDay() + 6) % 7; return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() - dow) - 7 * 36e5 };
const wkId = (ms = Date.now()) => new Date(wkStart(ms) + 7 * 36e5).toISOString().slice(0, 10);
const LOMBA_MULAI = '2026-11-09'; // minggu pertama Lomba Kawasan
const LP = { absen: 5, misi: 1, karya: 15, baru: 10, fest: 10, vote: 3 };
// Festival Malam Minggu: tiap Sabtu 20.00–21.00 WIB
const festWin = (ms = Date.now()) => { const sat = wkStart(ms) + 5 * 864e5; const mulai = sat + 20 * 36e5; return { tgl: new Date(sat + 7 * 36e5).toISOString().slice(0, 10), mulai, akhir: mulai + 36e5 } };
const FEST_KOIN = 30;
// Voting Gedung: buka Rabu 00.00 – Sabtu 23.59 WIB, pemenang dibangun & diumumkan Minggu
// Toko Perabot: perabot dasar gratis, barang spesial dibeli pakai Koin Nada (tersimpan di inv:<u>)
const PERABOT_GRATIS = ['🛋️','🛏️','🪑','📺','🪴','💡','📚','🖼️','☕'];
const TOKO = [
  { e: '🕯️', nm: 'Lilin Aroma', h: 20, kat: 'hiasan' }, { e: '🌵', nm: 'Kaktus Mini', h: 25, kat: 'hiasan' }, { e: '🧸', nm: 'Boneka Beruang', h: 30, kat: 'hiasan' },
  { e: '🎤', nm: 'Mic Panggung', h: 40, kat: 'seni' }, { e: '🎧', nm: 'Headphone Studio', h: 40, kat: 'seni' }, { e: '🎨', nm: 'Palet Lukis', h: 40, kat: 'seni' },
  { e: '🎸', nm: 'Gitar', h: 60, kat: 'seni' }, { e: '🥁', nm: 'Drum', h: 60, kat: 'seni' }, { e: '🎥', nm: 'Kamera Film', h: 60, kat: 'seni' }, { e: '🪕', nm: 'Banjo', h: 70, kat: 'seni' },
  { e: '🎹', nm: 'Keyboard', h: 80, kat: 'seni' }, { e: '🎮', nm: 'Konsol Game', h: 90, kat: 'hiasan' }, { e: '🔮', nm: 'Bola Kristal', h: 90, kat: 'hiasan' },
  { e: '🪩', nm: 'Disco Ball', h: 100, kat: 'hiasan' }, { e: '🐠', nm: 'Akuarium Ikan', h: 120, kat: 'hewan' }, { e: '🏆', nm: 'Piala Emas', h: 150, kat: 'hiasan' },
  { e: '🐱', nm: 'Kucing', h: 200, kat: 'hewan' }, { e: '🐶', nm: 'Anjing', h: 200, kat: 'hewan' }
];
const TOKO_E = TOKO.map(t => t.e);
const GEDUNG = [
  { id: 'galeri', nm: 'Galeri & Studio Lukis', ic: '🎨', kaw: 'rupa', ds: 'Pameran lukisan, ilustrasi & mural warga' },
  { id: 'pertunjukan', nm: 'Gedung Pertunjukan & Sanggar Latihan', ic: '💃', kaw: 'tari', ds: 'Panggung tari & teater, ruang latihan' },
  { id: 'bioskop', nm: 'Bioskop & Studio Foto', ic: '🎬', kaw: 'film', ds: 'Nonton film pendek & pameran foto warga' },
  { id: 'perpustakaan', nm: 'Perpustakaan & Kedai Puisi', ic: '📖', kaw: 'sastra', ds: 'Rak buku warga, malam puisi & toko buku' },
  { id: 'pasarkriya', nm: 'Pasar Kriya & Butik', ic: '🧵', kaw: 'kriya', ds: 'Lapak keramik, ukiran, anyaman & fesyen warga' },
  { id: 'pendopo', nm: 'Pendopo Gamelan & Sanggar Batik', ic: '🪘', kaw: 'tradisi', ds: 'Latihan gamelan, wayang & membatik' },
  { id: 'balai', nm: 'Balai Warga & Majalah Kota', ic: '🏛️', kaw: 'pusat', ds: 'Info kota, papan peluang & redaksi Majalah Kota Seni' }
];
const voteWin = (ms = Date.now()) => { const ws = wkStart(ms); return { wk: wkId(ms), buka: ws + 2 * 864e5, tutup: ws + 6 * 864e5 } };
async function voteHasil(wk) {
  const [rows] = await redis([['HGETALL', 'vote:' + wk]]);
  const c = {}; let total = 0; const add = (u, id) => { if (GEDUNG.some(g => g.id === id)) { c[id] = (c[id] || 0) + 1; total++ } };
  if (Array.isArray(rows)) for (let i = 0; i < rows.length; i += 2) add(rows[i], rows[i + 1]);
  else if (rows && typeof rows === 'object') for (const k in rows) add(k, rows[k]);
  return { opsi: GEDUNG.map(g => Object.assign({}, g, { v: c[g.id] || 0 })), total };
}
const lpCmd = (u, n, ms) => [['HINCRBY', 'lp:' + wkId(ms), u, String(n)], ['EXPIRE', 'lp:' + wkId(ms), '3024000']];
const KAWS = ['musik', 'rupa', 'tari', 'film', 'sastra', 'kriya', 'tradisi'];
let lombaCache = { at: 0, body: null };
async function lombaWeek(ws, list, prof) {
  const we = ws + 7 * 864e5, id = wkId(ws);
  const [rows] = await redis([['HGETALL', 'lp:' + id]]);
  const pts = {};
  if (Array.isArray(rows)) for (let i = 0; i < rows.length; i += 2) pts[rows[i]] = +rows[i + 1] || 0;
  else if (rows && typeof rows === 'object') for (const k in rows) pts[k] = +rows[k] || 0;
  const K = {}; for (const k of KAWS) K[k] = { k, poin: 0, aktif: 0, baru: 0, top: [] };
  const kawOf = u => { const v = normProf(prof[u]); return v ? v.split(':')[0] : null };
  for (const w of list) { // warga baru minggu ini yang sudah memilih kawasan
    const u = String(w.u).toLowerCase(); if (!prof[u]) continue;
    const t = Date.parse(String(w.t || '') + 'T' + (w.j || '12:00') + ':00+07:00');
    if (t >= ws && t < we) { const k = kawOf(u); if (!k) continue; K[k].baru++; K[k].poin += LP.baru; pts[u] = (pts[u] || 0) }
  }
  for (const u in pts) { if (!pts[u]) continue; const k = kawOf(u); if (!k) continue; K[k].aktif++; K[k].poin += pts[u]; K[k].top.push({ u, p: pts[u] }) }
  const out = KAWS.map(k => { const c = K[k]; c.top = c.top.sort((a, b) => b.p - a.p).slice(0, 3); return c }).sort((a, b) => b.poin - a.poin || b.aktif - a.aktif);
  return out;
}
const level = exp => Math.floor(Math.sqrt((exp || 0) / 25)) + 1;
const hashKey = k => crypto.createHash('sha256').update(k).digest('hex').slice(0, 32);

// kebutuhan avatar: turun pelan tiap jam (juga saat offline)
const NEED_DECAY = { l: 5, e: 2, b: 4, m: 3, i: 2 };
// Tahap 2: jelajah = kunjungi distrik (inspirasi paling besar dari distrik DI LUAR bidangmu)
const AKSI = { jelajah: { cd: 30 }, roti: { koin: 15, l: 25 }, nasi: { koin: 30, l: 50 }, kopi: { koin: 12, e: 15 }, esteh: { koin: 8, l: 8, m: 5 }, tidur: {}, bangun: {}, mandi: { b: 50, cd: 10 }, nongkrong: { m: 12, cd: 10 }, dengar: { i: 18, m: 4, cd: 15 } };
// tidur = sesi panjang: energi naik pelan selama tidur, bangun otomatis kalau energi penuh
const SLEEP_RATE = 60; // energi per jam (±1 per menit)
// profesi warga dipilih sendiri saat masuk kota (bukan dari komentar IG)
const PROF = {
  musik: ['gitaris', 'vokalis', 'drummer', 'bassist', 'keyboard', 'komposer', 'penulis', 'produser', 'dj', 'tiup', 'sound', 'penyiar'],
  rupa: ['pelukis', 'digital', 'komik', 'karakter', 'desainer', 'tattoo', 'mural'],
  tari: ['penari', 'teater', 'sutradara'],
  film: ['fotografer', 'filmmaker', 'videografer', 'editor', 'animator', 'gim', 'interaktif', 'sculpt3d', 'kreator'],
  sastra: ['sastra', 'puisi', 'story', 'editorbuku'],
  kriya: ['keramik', 'kayu', 'batu', 'patung', 'anyaman', 'tekstil', 'fesyen', 'kriya'],
  tradisi: ['batik', 'dalang', 'gamelan', 'tradisi']
};
// pilihan lama (6 kawasan) -> 7 bidang Tahap 1. Pusat Kota = belum pilih bidang (null)
function normProf(v) {
  if (!v) return null; const [pk, ps] = String(v).split(':'); if (!pk || !ps) return null;
  if (PROF[pk] && PROF[pk].includes(ps)) return pk + ':' + ps;
  if (ps === 'batik') return 'tradisi:batik'; if (ps === 'fotografer' || ps === 'sculpt3d') return 'film:' + ps;
  if (pk === 'visual' || pk === 'ilustrator') return PROF.rupa.includes(ps) ? 'rupa:' + ps : PROF.film.includes(ps) ? 'film:' + ps : null;
  if (pk === 'cerita' || pk === 'lainnya') return PROF.tari.includes(ps) ? 'tari:' + ps : PROF.sastra.includes(ps) ? 'sastra:' + ps : null;
  if (pk === 'kriya' || pk === 'pahat') return PROF.kriya.includes(ps) ? 'kriya:' + ps : null;
  return null;
}
function needNow(raw) {
  let n = null; try { n = raw ? JSON.parse(raw) : null } catch (e) { n = null }
  const now = Date.now(); if (!n) n = { l: 80, e: 80, b: 80, m: 70, i: 50, t: now, kc: 0, cd: {} };
  const h = Math.max(0, (now - (n.t || now)) / 36e5);
  for (const k in NEED_DECAY) {
    if (k === 'e' && n.zz) continue;
    // kebersihan habis = mood turun 2x lebih cepat
    const mult = (n.zz && k !== 'l' ? 0.4 : 1) * (k === 'm' && (n.b || 0) <= 0 ? 2 : 1);
    n[k] = Math.max(0, Math.min(100, (n[k] == null ? 80 : n[k]) - NEED_DECAY[k] * h * mult));
  }
  if (n.zz) { n.e = Math.min(100, (n.e == null ? 80 : n.e) + SLEEP_RATE * h); if (n.e >= 100) { n.zz = null; n.woke = now } }
  n.t = now; n.cd = n.cd || {}; return n;
}
const r1 = x => Math.round(x * 10) / 10;
// Tahap 2 (konsep): lapar/energi habis = lemas (tidak bisa kerja); kebersihan habis = mood turun cepat;
// mood habis = hasil kerja berkurang; inspirasi habis = tidak bisa kerja seni (kerja non-seni tetap bisa)
const isLemas = n => n.l <= 0 || n.e <= 0;
const sebabOf = n => [n.l <= 0 && 'lapar', n.e <= 0 && 'energi', n.b <= 0 && 'bersih', n.m <= 0 && 'mood', n.i <= 0 && 'inspirasi'].filter(Boolean);
// kerja: seni (mini game distrik) vs non-seni (pusat kota: bayaran kecil, tanpa inspirasi)
const JOB = { seni: { seni: true }, studio: { seni: true }, beat: { seni: true }, kantor: {}, warung: {}, kurir: {}, bersih: {}, kasir: {} };
const DISTRIK = ['musik', 'rupa', 'tari', 'film', 'sastra', 'kriya', 'tradisi'];
let lemasCache = { at: 0, body: null };
function needOut(n, koin) {
  return { lapar: r1(n.l), energi: r1(n.e), bersih: r1(n.b), mood: r1(n.m), inspirasi: r1(n.i), lemas: isLemas(n), sebab: sebabOf(n), kerja: n.kc || 0, karier: Math.min(5, Math.floor((n.kc || 0) / 10)), koin, cd: n.cd, now: Date.now(), tidur: n.zz || null, rate: SLEEP_RATE };
}


// ---- Karya warga untuk Layar Raksasa Alun-alun (wajib disetujui admin dulu) ----
const KARYA_JENIS = { gambar: 'Gambar', foto: 'Foto', lagu: 'Lagu', video: 'Video' };
const LINK_OK = ['youtube.com', 'youtu.be', 'spotify.com', 'soundcloud.com', 'instagram.com', 'tiktok.com', 'music.apple.com', 'drive.google.com'];
function cleanLink(s) {
  s = String(s || '').trim(); if (!s) return '';
  try { const x = new URL(s); if (x.protocol !== 'https:') return null; const h = x.hostname.replace(/^www\./, '').replace(/^m\./, ''); if (!LINK_OK.some(d => h === d || h.endsWith('.' + d))) return null; return x.toString().slice(0, 300) } catch (e) { return null }
}
async function karyaMetas(ids) {
  if (!ids || !ids.length) return [];
  const [vals] = await redis([['MGET', ...ids.map(id => 'karya:' + id)]]);
  return (vals || []).map(v => { try { return v ? JSON.parse(v) : null } catch (e) { return null } }).filter(Boolean);
}

function send(res, code, obj) {
  res.statusCode = code;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(obj));
}

async function profil(u) {
  const d = today();
  const [koin, exp, streak, last, done, ver, chatc, pr, lk, inv] = await redis([
    ['GET', 'koin:' + u], ['GET', 'exp:' + u], ['GET', 'streak:' + u], ['GET', 'absen:' + u],
    ['SMEMBERS', 'misi:' + u + ':' + d], ['GET', 'ver:' + u], ['GET', 'chatc:' + u + ':' + d], ['HGET', 'prof', u], ['HGET', 'look', u], ['SMEMBERS', 'inv:' + u]
  ]);
  const e = +exp || 0, lv = level(e);
  return {
    u, koin: +koin || 0, exp: e, level: lv, nextExp: 25 * lv * lv, prevExp: 25 * (lv - 1) * (lv - 1),
    streak: last === d || last === yesterday() ? (+streak || 0) : 0, absenHariIni: last === d,
    misi: done || [], verified: !!ver, chatHariIni: +chatc || 0, tanggal: d, prof: normProf(pr), look: lk || null, inv: (inv || []).filter(e => TOKO_E.includes(e))
  };
}

module.exports = async (req, res) => {
  if (!process.env.SUPABASE_URL && (!URL_ || !TOKEN)) return send(res, 503, { error: 'Akun kota belum aktif.' });
  try {
    // ===== Game Lahanku (/main): cek Buku Warga, kode 4 angka, simpan progres =====
    {
      const q0 = new URL(req.url, 'http://x').searchParams;const ga = q0.get('a') || '';
      const tglJkt = (d = 0) => new Date(Date.now() + 7 * 3600e3 - d * 864e5).toISOString().slice(0, 10);
const mingguKey = (w = 0) => { const d = new Date(Date.now() + 7 * 3600e3 - w * 7 * 864e5); d.setUTCDate(d.getUTCDate() - (d.getUTCDay() + 6) % 7); return d.toISOString().slice(0, 10) };
      const EXP = String(86400 * 60);
      // akun yang ditolak admin = dibekuin (token lama ikut mati)
      { const bu = (() => { let b = req.body; if (typeof b === 'string') { try { b = JSON.parse(b) } catch (e) { b = {} } } return String((b && b.u) || '').toLowerCase().slice(0, 40) })();
        if (bu && /^main/.test(ga) && !['mainCek', 'mainMasuk', 'mainAdmin', 'mainOn', 'mainBug'].includes(ga)) {
          if (Date.now() - (globalThis.__bekuAt || 0) > 30000) { const [bk] = await redis([['SMEMBERS', 'mainbeku']]); globalThis.__beku = new Set(bk || []); globalThis.__bekuAt = Date.now() }
          if (globalThis.__beku && globalThis.__beku.has(bu)) return send(res, 200, { ok: false, beku: true, msg: 'Akun lo dibekuin admin. DM @viralindongid kalau ini salah.' }) } }
      const belumCek = async u => { const [x] = await redis([['SISMEMBER', 'mainbelum', u]]); return !!+x };
      const TAHAN = { ok: false, cek: true, msg: '⏳ Akun lo masih dicek admin. Follow @viralindongid + DM kode verifikasi lo biar fitur ini kebuka.' };
      // ----- kota bareng: posisi warga yang lagi di kota Lahanku -----
      const mainTok = u => crypto.createHmac('sha256', String(TOKEN)).update('mainpos:' + u).digest('hex').slice(0, 32);
      const mainOn = async () => { if (Date.now() - mainOnCache.at < 2500) return mainOnCache.list;
        const now = Date.now(); const [us] = await redis([['ZRANGEBYSCORE', 'mainon', String(now - 15000), '+inf']]); let list = [];
        if (us && us.length) { const [vals] = await redis([['MGET', ...us.slice(-40).map(u => 'mainpos:' + u)]]);
          list = (vals || []).map((v, i) => { try { return v ? Object.assign({ u: us.slice(-40)[i] }, JSON.parse(v)) : null } catch (e) { return null } }).filter(Boolean) }
        mainOnCache = { at: Date.now(), list }; return list };
      if (ga === 'mainOn') return send(res, 200, { ok: true, on: await mainOn() });
      if (ga === 'mainPos') { let bd = req.body; if (typeof bd === 'string') { try { bd = JSON.parse(bd) } catch (e) { bd = {} } } bd = bd || {};
        const pu = String(bd.u || '').toLowerCase().slice(0, 40), p = bd.p || {};
        if (!pu || bd.tok !== mainTok(pu)) return send(res, 200, { ok: false });
        const num = (v, a, b) => Math.max(a, Math.min(b, +v || 0));
        const EMO = ['👋', '❤️', '👏', '😂', '🔥', '🎵'], SENI = ['musik', 'lukis', 'kriya', 'foto', 'editor', 'ilustrator'], hexok = c => /^#[0-9a-f]{6}$/i.test(c || '');
        const q = { x: +num(p.x, 16.5, 400).toFixed(2), z: +num(p.z, -200, 245).toFixed(2), y: +num(p.y, -7, 7).toFixed(2),
          lk: /^\d{1,2}(:\d{1,2}){2,4}$/.test(p.lk || '') ? p.lk : '1:0:0', col: hexok(p.col) ? p.col : '#3F7CC4', tas: hexok(p.tas) ? p.tas : '#C0392B', aks: Math.max(0, Math.min(7, p.aks | 0)), seni: SENI.includes(p.seni) ? p.seni : '', lv: Math.max(1, Math.min(20, p.lv | 0)), tn: Math.max(0, Math.min(5, p.tn | 0)), pt: /^(kucing|anjing):#[0-9a-f]{6}$/i.test(p.pt || '') ? p.pt : '' };
        if (p.rm === 'band') { q.rm = 'band'; const JK = ['drum', 'bass', 'gitar', 'piano', 'talempong', 'mic']; if (JK.includes(p.jk)) q.jk = p.jk; if (Array.isArray(p.jn) && p.jn.length && q.jk) { q.jn = p.jn.slice(0, 30).map(a => [Math.max(0, Math.min(7, a[0] | 0)), Math.max(0, Math.min(4000, a[1] | 0))]); q.jb = Date.now() } } else if (['benih', 'roti', 'studio'].includes(p.rm)) q.rm = p.rm;
        if (EMO.includes(p.e) && +p.ea >= 0 && +p.ea < 6) { q.e = p.e; q.et = Date.now() - Math.round(+p.ea * 1000) }
        const GES = ['lambai', 'angkat', 'kasih', 'tari', 'dorong', 'tepuk', 'semangat', 'bingung', 'dada', 'tos', 'peluk', 'tonjok', 'kena', 'hore', 'ketawa', 'gitar', 'kamera'];
        if (GES.includes(p.g) && +p.ga >= 0 && +p.ga < 7) { q.g = p.g; q.gt = Date.now() - Math.round(+p.ga * 1000) }
        const cmd = [['SET', 'mainpos:' + pu, JSON.stringify(q), 'EX', '20'], ['ZADD', 'mainon', String(Date.now()), pu]];
        if (Math.random() < .05) cmd.push(['ZREMRANGEBYSCORE', 'mainon', '-inf', String(Date.now() - 60000)]);
        cmd.push(['LINDEX', 'donasi', '0'], ['LRANGE', 'chat:kota', '0', '19'], ['LRANGE', 'aksi:' + pu, '0', '19'], ['DEL', 'aksi:' + pu]);
        const rr = await redis(cmd); const ak = (rr[rr.length - 2] || []).map(x => { try { return JSON.parse(x) } catch (e) { return null } }).filter(Boolean);
        const cs = +bd.cs || 0; const chat = (rr[rr.length - 3] || []).map(x => { try { return JSON.parse(x) } catch (e) { return null } }).filter(c => c && c.ts > cs).reverse();
        let dn = null; try { dn = JSON.parse(rr[rr.length - 4]) } catch (e) {}
        return send(res, 200, { ok: true, on: await mainOn(), now: Date.now(), aksi: ak, chat, dn }) }
      // ----- interaksi antar warga: aksi, ajakan (terima/tolak), pertemanan + hati -----
      if (ga === 'mainAksi') { let b = req.body; if (typeof b === 'string') { try { b = JSON.parse(b) } catch (e) { b = {} } } b = b || {};
        const u = String(b.u || '').toLowerCase().slice(0, 40), t = String(b.t || '').toLowerCase().slice(0, 40), a = String(b.a || '');
        if (!u || b.tok !== mainTok(u) || !t || t === u) return send(res, 200, { ok: false });
        const OK = ['sapa', 'tos', 'tepuk', 'pukul', 'hadiah', 'tip', 'peluk_req', 'peluk_ok', 'joget_req', 'joget_ok', 'teman_req', 'teman_ok', 'tolak'];
        if (!OK.includes(a)) return send(res, 200, { ok: false });
        const ev = { from: u, a, ts: Date.now() }; if (a === 'tolak') ev.apa = String(b.apa || '').slice(0, 10); if (a === 'tip') ev.n = Math.max(1, Math.min(50, b.n | 0));
        if (a === 'hadiah') { const IT = ['wortel', 'tomat', 'gandum', 'bambu', 'kapas', 'pewarna', 'stroberi', 'jagung', 'labu', 'jamur', 'bunga', 'buah', 'kayu', 'batu', 'tanahliat', 'momen', 'roti', 'telur', 'suling', 'gitar', 'drum', 'lukisan', 'lukisanbesar', 'gerabah', 'patung', 'fotokota', 'videopendek', 'videojadi', 'trailer', 'ilustrasi', 'poster', 'komik', 'lampuk', 'bangkuk', 'potk'];
          if (!IT.includes(b.item)) return send(res, 200, { ok: false }); ev.item = b.item; ev.n = Math.max(1, Math.min(20, b.n | 0)) }
        const pair = [u, t].sort().join('|'); const cmd = [['RPUSH', 'aksi:' + t, JSON.stringify(ev)], ['LTRIM', 'aksi:' + t, '-30', '-1'], ['EXPIRE', 'aksi:' + t, '120']];
        if (a === 'teman_ok') cmd.push(['SADD', 'teman:' + u, t], ['SADD', 'teman:' + t, u], ['HSETNX', 'hatip', pair, '1']);
        await redis(cmd); let hati = null;
        if (['sapa', 'tos', 'tepuk', 'hadiah', 'peluk_ok', 'joget_ok'].includes(a)) { const [fr] = await redis([['SISMEMBER', 'teman:' + u, t]]);
          if (+fr) { const d = new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10); const [nx] = await redis([['SET', 'hd:' + pair + ':' + d + ':' + a, '1', 'NX', 'EX', '172800']]);
            const [h0] = await redis([['HGET', 'hatip', pair]]); hati = +h0 || 0; if (nx && hati < 10) { const [h1] = await redis([['HINCRBY', 'hatip', pair, '1']]); hati = +h1 } } }
        return send(res, 200, { ok: true, hati }) }
      if (ga === 'mainTeman') { const u = String(q0.get('u') || '').toLowerCase().slice(0, 40); if (!u) return send(res, 200, { ok: false });
        const [L] = await redis([['SMEMBERS', 'teman:' + u]]); const T = (L || []).slice(0, 100); const H = T.length ? (await redis([['HMGET', 'hatip', ...T.map(x => [u, x].sort().join('|'))]]))[0] : [];
        return send(res, 200, { ok: true, teman: T.map((x, i) => ({ u: x, hati: +(H || [])[i] || 0 })).sort((a, b) => b.hati - a.hati) }) }
      // ----- ekosistem: pameran karya mingguan, proyek kota, pasar antarwarga -----
      const KARYA_OK = ['suling', 'gitar', 'drum', 'lukisan', 'lukisanbesar', 'gerabah', 'patung', 'fotokota', 'videopendek', 'videojadi', 'trailer', 'ilustrasi', 'poster', 'komik'];
      const JUAL_OK = KARYA_OK.concat(['wortel', 'tomat', 'gandum', 'bambu', 'kapas', 'pewarna', 'jamur', 'bunga', 'buah', 'kayu', 'batu', 'tanahliat', 'momen', 'roti', 'telur', 'stroberi', 'jagung', 'labu']);
      const PROYEK = { nama: 'Panggung Kota', butuh: { kayu: 500, batu: 300 } };
      const minggu = () => { const d = new Date(Date.now() + 7 * 3600e3); const i = (d.getUTCDay() + 6) % 7; return new Date(d.getTime() - i * 864e5).toISOString().slice(0, 10) };
      const body0 = () => { let b = req.body; if (typeof b === 'string') { try { b = JSON.parse(b) } catch (e) { b = {} } } return b || {} };
      const auth = b => { const u = String(b.u || '').toLowerCase().slice(0, 40); return u && b.tok === mainTok(u) ? u : null };
      const lookOk = l => { l = l || {}; const hx = c => /^#[0-9a-f]{6}$/i.test(c || ''); return { lk: /^\d{1,2}(:\d{1,2}){2,4}$/.test(l.lk || '') ? l.lk : '1:0:0', col: hx(l.col) ? l.col : '#3F7CC4', tas: hx(l.tas) ? l.tas : '#C0392B', aks: Math.max(0, Math.min(7, l.aks | 0)) } };
      const W30 = String(86400 * 30);
      if (ga === 'mainPameran' && req.method === 'GET') { const wk = minggu(); const [h] = await redis([['HGETALL', 'pameran:' + wk]]); const ent = [];
        for (let i = 0; i < (h || []).length; i += 2) { try { ent.push(Object.assign({ u: h[i] }, JSON.parse(h[i + 1]))) } catch (e) {} }
        const lk = ent.length ? await redis(ent.map(e => ['SCARD', 'pamlike:' + wk + ':' + e.u])) : [];
        ent.forEach((e, i) => e.likes = +lk[i] || 0); ent.sort((a, b) => b.likes - a.likes || a.ts - b.ts);
        res.setHeader('Cache-Control', 'public, max-age=10'); return send(res, 200, { ok: true, minggu: wk, karya: ent }) }
      if (ga === 'mainPameran') { const b = body0(), u = auth(b); if (!u) return send(res, 200, { ok: false, msg: 'Masuk pakai akun dulu.' });
        if (!KARYA_OK.includes(b.k)) return send(res, 200, { ok: false, msg: 'Itu bukan karya.' }); const wk = minggu();
        await redis([['HSET', 'pameran:' + wk, u, JSON.stringify(Object.assign({ k: b.k, ts: Date.now() }, lookOk(b.look)))], ['EXPIRE', 'pameran:' + wk, W30]]); return send(res, 200, { ok: true }) }
      if (ga === 'mainLike') { const b = body0(), u = auth(b), t = String(b.t || '').toLowerCase().slice(0, 40); if (!u || !t || t === u) return send(res, 200, { ok: false }); const wk = minggu();
        const [ad] = await redis([['SADD', 'pamlike:' + wk + ':' + t, u], ['EXPIRE', 'pamlike:' + wk + ':' + t, W30]]); return send(res, 200, { ok: true, baru: +ad === 1 }) }
      // ----- 🏗️ PROYEK KOTA berantai: tiap proyek selesai ngubah kota -----
      const PROYEKS = [{ id: 'panggung', nama: 'Panggung Festival', butuh: { kayu: 500, batu: 300 }, jadi: 1 }, { id: 'taman', nama: 'Taman Bunga Alun-alun', butuh: { bunga: 150, potk: 12, kayu: 120 } },
        { id: 'lampion', nama: 'Lampion Alun-alun', butuh: { lampuk: 20, kapas: 80, pewarna: 80 } }, { id: 'gapura', nama: 'Gapura Kota Seni', butuh: { kayu: 400, batu: 400, patung: 6 } },
        { id: 'galeri', nama: 'Dinding Galeri Kota', butuh: { lukisan: 20, ilustrasi: 20, gerabah: 12, kayu: 250 } }];
      const proyekStatus = async () => { const keys = []; PROYEKS.forEach(p => Object.keys(p.butuh).forEach(k => keys.push('proyek:' + p.id + ':' + k))); const [v] = await redis([['MGET', ...keys]]); let i = 0;
        const L = PROYEKS.map(p => { const ada = {}; for (const k in p.butuh) ada[k] = +(v[i++]) || 0; return { id: p.id, nama: p.nama, butuh: p.butuh, ada, done: !!p.jadi || Object.keys(p.butuh).every(k => ada[k] >= p.butuh[k]) } }); return L };
      if (ga === 'mainProyek' && req.method === 'GET') { const L = await proyekStatus(); const cur = L.find(p => !p.done) || null;
        const [top] = cur ? await redis([['ZREVRANGE', 'proyek:' + cur.id + ':by', '0', '4', 'WITHSCORES']]) : [[]]; const t5 = []; for (let i = 0; i < (top || []).length; i += 2) t5.push({ u: top[i], n: +top[i + 1] });
        res.setHeader('Cache-Control', 'public, max-age=10'); return send(res, 200, { ok: true, selesai: L.filter(p => p.done).map(p => p.id), cur, top: t5, nama: cur ? cur.nama : 'Semua proyek selesai', butuh: cur ? cur.butuh : {}, ada: cur ? cur.ada : {}, total: L.length }) }
      if (ga === 'mainSetor') { const b = body0(), u = auth(b); if (!u) return send(res, 200, { ok: false, msg: 'Masuk pakai akun dulu.' });
        const L = await proyekStatus(), cur = L.find(p => !p.done); if (!cur) return send(res, 200, { ok: false, msg: 'Semua proyek udah selesai!' });
        const k = String(b.k || ''), n = Math.max(1, Math.min(200, b.n | 0)); if (!(k in cur.butuh)) return send(res, 200, { ok: false, msg: 'Proyek ini nggak butuh barang itu.' });
        const [tot] = await redis([['INCRBY', 'proyek:' + cur.id + ':' + k, String(n)], ['ZINCRBY', 'proyek:' + cur.id + ':by', String(n), u]]); return send(res, 200, { ok: true, total: +tot, id: cur.id }) }
      if (ga === 'mainProyekKlaim') { const b = body0(), u = auth(b); if (!u) return send(res, 200, { ok: false }); const L = await proyekStatus(), out = [];
        for (const p of L.filter(p => p.done)) { const [ad, sc] = await redis([['SADD', 'proyekklaim:' + p.id, u], ['ZSCORE', 'proyek:' + p.id + ':by', u]]); if (+ad) out.push({ id: p.id, nama: p.nama, nyumbang: +sc || 0 }) }
        return send(res, 200, { ok: true, klaim: out }) }
      // ----- chat kota, laporan, usulan, berita, donasi, admin -----
      const KASAR = ['anjing', 'anjir', 'anjay', 'bangsat', 'babi', 'kontol', 'memek', 'ngentot', 'ngewe', 'goblok', 'goblog', 'tolol', 'bego', 'kampret', 'jancok', 'jancuk', 'asu', 'bajingan', 'pepek', 'pantek', 'puki', 'lonte', 'perek', 'pelacur', 'idiot', 'tai', 'taik', 'brengsek', 'keparat', 'fuck', 'shit', 'bitch', 'dick', 'pussy', 'asshole', 'bastard', 'kntl', 'mmk', 'bgst', 'anjg', 'njing', 'ngtd', 'coli', 'sange', 'bokep'];
      const saring = (t, max) => { let x = String(t || '').replace(/[\u0000-\u001f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max || 120);
        x = x.replace(/(https?:\/\/|www\.)\S+/gi, '[link]').replace(/\b[\w-]+\.(com|net|id|co|xyz|ly|me|io|org|site|link)\b\S*/gi, '[link]').replace(/(\+?62|\b0)8[\d\s-]{7,14}/g, '[nomor]');
        const nm = w => w.toLowerCase().replace(/0/g, 'o').replace(/1/g, 'i').replace(/3/g, 'e').replace(/4/g, 'a').replace(/5/g, 's').replace(/7/g, 't').replace(/[^a-z]/g, '').replace(/(.)\1+/g, '$1');
        return x.split(' ').map(w => { const n = nm(w); return n && KASAR.some(k => n === k || (k.length > 4 && n.includes(k))) ? '*'.repeat(Math.max(3, Math.min(6, w.length))) : w }).join(' ') };
      const parseL = L => (L || []).map(x => { try { return JSON.parse(x) } catch (e) { return null } }).filter(Boolean);
      if (ga === 'mainChat' && req.method === 'GET') { const sc = +q0.get('s') || 0; const [L] = await redis([['LRANGE', 'chat:kota', '0', '39']]); return send(res, 200, { ok: true, chat: parseL(L).filter(c => c.ts > sc).reverse() }) }
      if (ga === 'mainChat') { const b = body0(), u = auth(b); if (!u) return send(res, 200, { ok: false, msg: 'Masuk pakai akun dulu.' }); if (await belumCek(u)) return send(res, 200, TAHAN);
        const m = saring(b.m, 120); if (!m) return send(res, 200, { ok: false });
        const [ban, rl, cnt] = await redis([['SISMEMBER', 'chatban', u], ['SET', 'chatrl:' + u, '1', 'NX', 'EX', '2'], ['INCR', 'chatm:' + u], ['EXPIRE', 'chatm:' + u, '60']]);
        if (+ban) return send(res, 200, { ok: false, msg: 'Chat lo lagi dibatasi admin.' }); if (rl !== 'OK') return send(res, 200, { ok: false, msg: 'Pelan-pelan, tunggu 2 detik.' }); if (+cnt > 12) return send(res, 200, { ok: false, msg: 'Kebanyakan chat, istirahat 1 menit ya.' });
        const c = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 5), u, m, ts: Date.now() }; await redis([['LPUSH', 'chat:kota', JSON.stringify(c)], ['LTRIM', 'chat:kota', '0', '79']]); return send(res, 200, { ok: true, c }) }
      if (ga === 'mainLapor') { const b = body0(), u = auth(b); if (!u) return send(res, 200, { ok: false });
        const [rl] = await redis([['SET', 'laporrl:' + u, '1', 'NX', 'EX', '20']]); if (rl !== 'OK') return send(res, 200, { ok: false, msg: 'Laporan lo udah masuk, tunggu sebentar.' });
        await redis([['LPUSH', 'lapor', JSON.stringify({ dari: u, id: String(b.id || '').slice(0, 20), t: String(b.t || '').toLowerCase().slice(0, 40), m: String(b.m || '').slice(0, 140), why: String(b.why || '').slice(0, 60), ts: Date.now() })], ['LTRIM', 'lapor', '0', '199']]); return send(res, 200, { ok: true }) }
      if (ga === 'mainUsul' && req.method === 'GET') { const [h, v] = await redis([['HGETALL', 'usul'], ['HGETALL', 'usulvote']]); const V = {}; for (let i = 0; i < (v || []).length; i += 2)V[v[i]] = +v[i + 1];
        const L = []; for (let i = 0; i < (h || []).length; i += 2) { try { L.push(Object.assign({ id: h[i], v: V[h[i]] || 0 }, JSON.parse(h[i + 1]))) } catch (e) {} }
        L.sort((a, b) => (b.v - a.v) || (b.ts - a.ts)); return send(res, 200, { ok: true, usul: L.slice(0, 40) }) }
      if (ga === 'mainUsul') { const b = body0(), u = auth(b); if (!u) return send(res, 200, { ok: false, msg: 'Masuk pakai akun dulu.' }); const t = saring(b.t, 140); if (t.length < 8) return send(res, 200, { ok: false, msg: 'Usulannya kependekan.' });
        const [rl] = await redis([['SET', 'usulrl:' + u + ':' + tglJkt(), '1', 'NX', 'EX', '90000']]); if (rl !== 'OK') return send(res, 200, { ok: false, msg: 'Satu usulan per hari ya. Besok lagi!' });
        const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 5); await redis([['HSET', 'usul', id, JSON.stringify({ u, t, ts: Date.now(), st: 'baru' })], ['SADD', 'usulv:' + id, u], ['HSET', 'usulvote', id, '1']]); return send(res, 200, { ok: true, id }) }
      if (ga === 'mainVote') { const b = body0(), u = auth(b), id = String(b.id || '').slice(0, 20); if (!u || !id) return send(res, 200, { ok: false, msg: 'Masuk pakai akun dulu.' });
        const [ex] = await redis([['HEXISTS', 'usul', id]]); if (!+ex) return send(res, 200, { ok: false }); const [ad] = await redis([['SADD', 'usulv:' + id, u]]); if (!+ad) return send(res, 200, { ok: false, msg: 'Lo udah dukung usulan ini.' });
        const [v] = await redis([['HINCRBY', 'usulvote', id, '1']]); return send(res, 200, { ok: true, v: +v }) }
      if (ga === 'mainBerita') { const [B, baru, D, tot] = await redis([['LRANGE', 'berita', '0', '14'], ['SCARD', 'main:baru:' + tglJkt()], ['LRANGE', 'donasi', '0', '4'], ['GET', 'donasitotal']]);
        return send(res, 200, { ok: true, berita: parseL(B), baru: +baru || 0, on: (await mainOn()).length, donasi: parseL(D), total: +tot || 0 }) }
      if (ga === 'mainDonasi') { const [D, tot, tg, du] = await redis([['LRANGE', 'donasi', '0', '29'], ['GET', 'donasitotal'], ['GET', 'donasitarget'], ['SMEMBERS', 'donatur']]); let target = null; try { target = JSON.parse(tg) } catch (e) {}
        return send(res, 200, { ok: true, donasi: parseL(D), total: +tot || 0, link: process.env.SAWERIA_URL || '', target: target || { t: 'Bikin Festival Kota Seni makin meriah', a: 500000, mulai: 0 }, donatur: du || [] }) }
      if (ga === 'mainSaweria') { const HK = process.env.SAWERIA_HOOK || ''; if (!HK || q0.get('k') !== HK) return send(res, 403, { ok: false }); const b = body0();
        const a = Math.max(0, Math.round(+b.amount_raw || +b.amount || 0)), n = saring(b.donator_name || 'Warga', 30) || 'Warga', m = saring(b.message || '', 120);
        const du = String(b.donator_name || '').trim().replace(/^@/, '').toLowerCase().slice(0, 40); const [ada] = du ? await redis([['HEXISTS', 'mainpin', du]]) : [0];
        await redis([['LPUSH', 'donasi', JSON.stringify({ n, a, m, ts: Date.now(), u: +ada ? du : '' })], ['LTRIM', 'donasi', '0', '99'], ['INCRBY', 'donasitotal', String(a)], ...(+ada ? [['SADD', 'donatur', du], ['HINCRBY', 'donaturjml', du, String(a)]] : [])]); return send(res, 200, { ok: true }) }
      if (ga === 'mainAdmin') { const b = body0(); const kh = crypto.createHash('sha256').update('ks-mod:' + String(b.key || '')).digest('hex'); let peran = ADMIN && b.key === ADMIN ? 'admin' : null; let modNm = '';
        if (!peran && b.key) { const [m] = await redis([['HGET', 'modkey', kh]]); if (m) { peran = 'mod'; try { modNm = JSON.parse(m).nm } catch (e) { } } }
        if (!peran) return send(res, 403, { ok: false, msg: 'Kunci admin/moderator salah.' }); const d = b.do, tu = String(b.u || '').toLowerCase().slice(0, 40); const host = req.headers['x-forwarded-host'] || req.headers.host || 'kotaseni.vercel.app';
        if (peran === 'mod' && !['list', 'setuju', 'tolak', 'hapuschat', 'ban', 'unban', 'hapuslapor'].includes(d)) return send(res, 403, { ok: false, msg: 'Moderator nggak bisa ngelakuin ini.' });
        if (d === 'kodebuat') { const kode = String(b.kode || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 20); if (kode.length < 4) return send(res, 200, { ok: false, msg: 'Kode minimal 4 huruf/angka.' });
          const koin = Math.max(0, Math.min(5000, b.koin | 0)), k = String(b.k || '').replace(/[^a-z_]/g, '').slice(0, 20), n = Math.max(0, Math.min(50, b.n | 0)), maks = Math.max(1, Math.min(100000, b.maks | 0 || 100)), hari = Math.max(1, Math.min(60, b.hari | 0 || 3));
          if (!koin && !(k && n)) return send(res, 200, { ok: false, msg: 'Isi hadiahnya (koin atau barang).' });
          await redis([['HSET', 'kodeig', kode, JSON.stringify({ koin, k, n, maks, sampai: Date.now() + hari * 864e5, ts: Date.now() })]]); return send(res, 200, { ok: true, kode }) }
        if (d === 'warga') { const ig = Math.max(0, Math.min(10000000, b.ig | 0)), tt = Math.max(0, Math.min(10000000, b.tt | 0)); const bn = saring(String(b.band || ''), 30); await redis([['HSET', 'wargakota', 'ig', String(ig), 'tt', String(tt), 'band', bn]]); return send(res, 200, { ok: true }) }
        if (d === 'kodelist') { const [h] = await redis([['HGETALL', 'kodeig']]); const L = []; for (let i = 0; i < (h || []).length; i += 2) { try { L.push(Object.assign({ kode: h[i] }, JSON.parse(h[i + 1]))) } catch (e) { } }
          const c = L.length ? await redis(L.map(o => ['SCARD', 'kodepakai:' + o.kode])) : []; L.forEach((o, i) => o.dipakai = +c[i] || 0); L.sort((x, y) => y.ts - x.ts); return send(res, 200, { ok: true, kode: L }) }
        if (d === 'kodehapus') { const kode = String(b.kode || '').toUpperCase().slice(0, 20); await redis([['HDEL', 'kodeig', kode]]); return send(res, 200, { ok: true }) }
        if (d === 'modlist') { const [h] = await redis([['HGETALL', 'modkey']]); const L = []; for (let i = 0; i < (h || []).length; i += 2) { try { L.push(Object.assign({ id: h[i].slice(0, 10) }, JSON.parse(h[i + 1]))) } catch (e) { } } return send(res, 200, { ok: true, mod: L }) }
        if (d === 'modbuat') { const nm = String(b.nm || '').trim().slice(0, 30); if (!nm) return send(res, 200, { ok: false, msg: 'Isi nama moderatornya.' }); const kunci = 'mod-' + crypto.randomBytes(6).toString('hex'); await redis([['HSET', 'modkey', crypto.createHash('sha256').update('ks-mod:' + kunci).digest('hex'), JSON.stringify({ nm, ts: Date.now() })]]); return send(res, 200, { ok: true, kunci }) }
        if (d === 'modhapus') { const id = String(b.id || ''); const [h] = await redis([['HKEYS', 'modkey']]); const k = (h || []).find(x => x.slice(0, 10) === id); if (k) await redis([['HDEL', 'modkey', k]]); return send(res, 200, { ok: true }) }
        if (d === 'list') { const [bl, kd, lp, us, uv, br, dn, cb, ch, bg, cr] = await redis([['SMEMBERS', 'mainbelum'], ['HGETALL', 'mainkode'], ['LRANGE', 'lapor', '0', '49'], ['HGETALL', 'usul'], ['HGETALL', 'usulvote'], ['LRANGE', 'berita', '0', '29'], ['LRANGE', 'donasi', '0', '29'], ['SMEMBERS', 'chatban'], ['LRANGE', 'chat:kota', '0', '79'], ['LRANGE', 'bug', '0', '39'], ['LRANGE', 'curang', '0', '29']]);
          const K = {}; for (let i = 0; i < (kd || []).length; i += 2)K[kd[i]] = kd[i + 1]; const V = {}; for (let i = 0; i < (uv || []).length; i += 2)V[uv[i]] = +uv[i + 1];
          const U = []; for (let i = 0; i < (us || []).length; i += 2) { try { U.push(Object.assign({ id: us[i], v: V[us[i]] || 0 }, JSON.parse(us[i + 1]))) } catch (e) {} }
          // daftar tunggu = yang ditandai belum + semua yang punya kode tapi belum disetujui/dibekuin/di Buku Warga (dulu ada yang 'hilang' dari daftar)
          const [okL, bkL] = await redis([['SMEMBERS', 'mainok'], ['SMEMBERS', 'mainbeku']]); const okS = new Set(okL || []), bkS = new Set(bkL || []); const wS = await warga(host);
          const semua = [...new Set([...(bl || []), ...Object.keys(K)])].filter(u => !okS.has(u) && !bkS.has(u) && !wS.has(u));
          const tunggu = semua.map(u => { const [k, ts] = String(K[u] || '').split('|'); return { u, kode: k || '-', ts: +ts || 0 } }).sort((a, b) => b.ts - a.ts);
          if (peran === 'mod') return send(res, 200, { ok: true, peran, modNm, tunggu, lapor: parseL(lp), ban: cb || [], chat: parseL(ch) });
          return send(res, 200, { ok: true, peran, tunggu, lapor: parseL(lp), usul: U.sort((a, b) => b.v - a.v), berita: parseL(br), donasi: parseL(dn), ban: cb || [], chat: parseL(ch), bug: parseL(bg), curang: parseL(cr) }) }
        if (d === 'cekwarga') { let q = String(b.q || '').trim().toLowerCase().replace(/^@/, '').slice(0, 40); if (!q) return send(res, 200, { ok: false, msg: 'Isi username atau kode.' });
          let u = q; if (/^\d{6}$/.test(q)) { const [kd] = await redis([['HGETALL', 'mainkode']]); u = ''; for (let i = 0; i < (kd || []).length; i += 2) if (String(kd[i + 1]).split('|')[0] === q) { u = kd[i]; break } if (!u) return send(res, 200, { ok: true, ada: false, q, msg: 'Kode ' + q + ' nggak ketemu di sistem (mungkin kode lama / salah ketik).' }) }
          const [sn, ok, bl, bk, kd] = await redis([['HEXISTS', 'mainseni', u], ['SISMEMBER', 'mainok', u], ['SISMEMBER', 'mainbelum', u], ['SISMEMBER', 'mainbeku', u], ['HGET', 'mainkode', u]]); const set = await warga(host);
          return send(res, 200, { ok: true, ada: !!+sn, u, buku: set.has(u), setuju: !!+ok, nunggu: !!+bl, beku: !!+bk, kode: kd ? String(kd).split('|')[0] : '' }) }
        if (d === 'setuju') { await redis([['SADD', 'mainok', tu], ['SREM', 'mainbelum', tu], ['SREM', 'mainbeku', tu]]); globalThis.__bekuAt = 0; return send(res, 200, { ok: true }) }
        if (d === 'tolak') { const [rk] = await redis([['HGET', 'rumahku', tu]]); if (rk) { const [oc, on] = String(rk).split(':'); await redis([['HDEL', 'rumah:' + oc, on], ['HDEL', 'rumahku', tu]]) } await redis([['SADD', 'mainbeku', tu], ['SREM', 'mainbelum', tu], ['HDEL', 'mainkode', tu], ['SREM', 'mainok', tu], ['ZREM', 'mainon', tu]]); globalThis.__bekuAt = 0; return send(res, 200, { ok: true }) }
        if (d === 'hapuschat') { const [L] = await redis([['LRANGE', 'chat:kota', '0', '79']]); const raw = (L || []).find(x => { try { return JSON.parse(x).id === b.id } catch (e) { return false } }); if (raw) await redis([['LREM', 'chat:kota', '1', raw]]); return send(res, 200, { ok: true }) }
        if (d === 'ban') { await redis([['SADD', 'chatban', tu]]); return send(res, 200, { ok: true }) }
        if (d === 'unban') { await redis([['SREM', 'chatban', tu]]); return send(res, 200, { ok: true }) }
        if (d === 'berita') { const t = String(b.t || '').trim().slice(0, 300); if (!t) return send(res, 200, { ok: false }); await redis([['LPUSH', 'berita', JSON.stringify({ t, ts: Date.now() })], ['LTRIM', 'berita', '0', '29']]); return send(res, 200, { ok: true }) }
        if (d === 'hapusberita') { const [L] = await redis([['LRANGE', 'berita', '0', '29']]); const raw = (L || []).find(x => { try { return JSON.parse(x).ts === +b.ts } catch (e) { return false } }); if (raw) await redis([['LREM', 'berita', '1', raw]]); return send(res, 200, { ok: true }) }
        if (d === 'usulst') { const id = String(b.id || '').slice(0, 20); const [v] = await redis([['HGET', 'usul', id]]); if (!v) return send(res, 200, { ok: false }); const o = JSON.parse(v);
          if (b.st === 'hapus') { await redis([['HDEL', 'usul', id], ['HDEL', 'usulvote', id], ['DEL', 'usulv:' + id]]); return send(res, 200, { ok: true }) } o.st = ['baru', 'dibahas', 'diterima', 'dikerjakan', 'selesai', 'ditolak'].includes(b.st) ? b.st : o.st; await redis([['HSET', 'usul', id, JSON.stringify(o)]]); return send(res, 200, { ok: true }) }
        if (d === 'donasi') { const a = Math.max(0, Math.round(+b.a || 0)); const du = String(b.u || '').replace(/^@/, '').toLowerCase().slice(0, 40); await redis([['LPUSH', 'donasi', JSON.stringify({ n: saring(b.n || 'Warga', 30), a, m: saring(b.m || '', 120), ts: Date.now(), u: du })], ['LTRIM', 'donasi', '0', '99'], ['INCRBY', 'donasitotal', String(a)], ...(du ? [['SADD', 'donatur', du], ['HINCRBY', 'donaturjml', du, String(a)]] : [])]); return send(res, 200, { ok: true }) }
        if (d === 'target') { const a = Math.max(0, Math.round(+b.a || 0)); const [tot] = await redis([['GET', 'donasitotal']]); await redis([['SET', 'donasitarget', JSON.stringify({ t: String(b.t || '').slice(0, 120), a, mulai: +tot || 0 })]]); return send(res, 200, { ok: true }) }
        if (d === 'donatur') { await redis([['SADD', 'donatur', tu]]); return send(res, 200, { ok: true }) }
        if (d === 'hapusseni') { const id = String(b.id || '').slice(0, 30); if (b.j === 'mural') await redis([['HDEL', 'mural', id]]); else if (b.j === 'kriya') await redis([['HDEL', 'kriya', id]]); else if (b.j === 'layar') await redis([['DEL', 'layar']]); else if (b.j === 'lukis') { const [L] = await redis([['LRANGE', 'lukis', '0', '29']]); const raw = (L || []).find(x => { try { return JSON.parse(x).id === id } catch (e) { return false } }); if (raw) await redis([['LREM', 'lukis', '1', raw]]) } return send(res, 200, { ok: true }) }
        if (d === 'hapusbug') { await redis([['DEL', 'bug']]); return send(res, 200, { ok: true }) }
        if (d === 'hapuslapor') { await redis([['DEL', 'lapor']]); return send(res, 200, { ok: true }) }
        return send(res, 400, { ok: false }) }
      if (ga === 'mainFest') { // Festival Sabtu 19.00–23.59 WIB: antre tampil di panggung, penonton tepuk tangan, juara mingguan
        const j = new Date(Date.now() + 7 * 3600e3), sabtu = j.getUTCDay() === 6, aktif = (sabtu && j.getUTCHours() >= 19) || (ADMIN && q0.get('uji') === ADMIN);
        const lalu = new Date(j.getTime() - (((j.getUTCDay() + 1) % 7) || 7) * 864e5).toISOString().slice(0, 10); const kini = j.toISOString().slice(0, 10); const SLOT = 45000;
        const ambil = async () => { const [v] = await redis([['GET', 'fest:' + kini]]); let st = null; try { st = JSON.parse(v) } catch (e) {} return st || { now: null, antri: [] } };
        const simpan = st => redis([['SET', 'fest:' + kini, JSON.stringify(st), 'EX', '172800']]);
        const maju = async st => { let ubah = false; if (st.now && Date.now() - st.now.mulai > SLOT) { await redis([['ZADD', 'festskor:' + kini, 'GT', String(st.now.tepuk + (st.now.bonus || 0)), st.now.u], ['EXPIRE', 'festskor:' + kini, String(86400 * 30)]]); st.now = null; ubah = true }
          if (!st.now && st.antri.length) { const nx = st.antri.shift(); st.now = { u: nx.u, seni: nx.seni, mulai: Date.now(), tepuk: 0, bonus: 0 }; ubah = true } if (ubah) await simpan(st); return st };
        const skor = async d => { const [r] = await redis([['ZREVRANGE', 'festskor:' + d, '0', '9', 'WITHSCORES']]); const o = []; for (let i = 0; i < (r || []).length; i += 2)o.push({ u: r[i], n: +r[i + 1] }); return o };
        if (req.method === 'GET') { if (!aktif) return send(res, 200, { ok: true, aktif: false, juara: (await skor(sabtu ? kini : lalu)).slice(0, 3), tgl: sabtu ? kini : lalu });
          const st = await maju(await ambil()); return send(res, 200, { ok: true, aktif: true, now: st.now, sisa: st.now ? Math.max(0, SLOT - (Date.now() - st.now.mulai)) : 0, antri: st.antri.slice(0, 10).map(a => a.u), skor: await skor(kini), tgl: kini }) }
        const b = body0(), u = auth(b); if (!u) return send(res, 200, { ok: false, msg: 'Masuk pakai akun dulu.' }); if (!aktif) return send(res, 200, { ok: false, msg: 'Festival cuma Sabtu jam 19.00 WIB.' });
        const st = await maju(await ambil());
        if (b.do === 'daftar') { if (await belumCek(u)) return send(res, 200, TAHAN); if ((st.now && st.now.u === u) || st.antri.some(a => a.u === u)) return send(res, 200, { ok: true, antri: st.antri.findIndex(a => a.u === u) + 1 }); if (st.antri.length >= 30) return send(res, 200, { ok: false, msg: 'Antrean penuh, coba bentar lagi.' });
          st.antri.push({ u, seni: String(b.seni || '').slice(0, 12) }); await simpan(st); await maju(st); return send(res, 200, { ok: true, antri: st.antri.findIndex(a => a.u === u) + 1 }) }
        if (b.do === 'tepuk') { if (!st.now || st.now.u === u || st.now.u !== b.t) return send(res, 200, { ok: false }); const [rl] = await redis([['SET', 'festtp:' + u, '1', 'NX', 'PX', '700']]); if (rl !== 'OK') return send(res, 200, { ok: false });
          const [c] = await redis([['INCR', 'festtpn:' + kini + ':' + st.now.mulai + ':' + u], ['EXPIRE', 'festtpn:' + kini + ':' + st.now.mulai + ':' + u, '120']]); if (+c > 25) return send(res, 200, { ok: false }); st.now.tepuk++; await simpan(st); return send(res, 200, { ok: true, n: st.now.tepuk }) }
        if (b.do === 'bonus') { if (!st.now || st.now.u !== u) return send(res, 200, { ok: false }); st.now.bonus = Math.max(st.now.bonus || 0, Math.min(40, b.n | 0)); await simpan(st); return send(res, 200, { ok: true }) }
        return send(res, 400, { ok: false }) }
      // ---------- seni di kota: mural, kriya, layar, lukisan ----------
      const hjs = a => { const o = {}; for (let i = 0; i < (a || []).length; i += 2) { try { o[a[i]] = JSON.parse(a[i + 1]) } catch (e) { } } return o };
      const gbrOk = (img, max) => typeof img === 'string' && /^data:image\/(jpeg|png);base64,/.test(img) && img.length <= max;
      const MURAL_ID = ['m1', 'm2'];
      if (ga === 'mainSeniKota') { const [M, K, Ly] = await redis([['HGETALL', 'mural'], ['HGETALL', 'kriya'], ['GET', 'layar']]); let layar = null; try { layar = Ly ? JSON.parse(Ly) : null } catch (e) { }
        return send(res, 200, { ok: true, mural: hjs(M), kriya: Object.entries(hjs(K)).map(([id, o]) => ({ id, ...o })), layar }) }
      if (ga === 'mainMural') { const b = body0(), u = auth(b); if (!u) return send(res, 200, { ok: false, msg: 'Masuk pakai akun dulu.' }); if (await belumCek(u)) return send(res, 200, TAHAN); const id = String(b.id || ''); if (!MURAL_ID.includes(id)) return send(res, 200, { ok: false, msg: 'Tembok gak dikenal.' });
        if (!gbrOk(b.img, 90000)) return send(res, 200, { ok: false, msg: 'Gambarnya kegedean.' });
        const [rl] = await redis([['SET', 'muralrl:' + u, '1', 'NX', 'EX', '120']]); if (rl !== 'OK') return send(res, 200, { ok: false, msg: 'Tunggu 2 menit sebelum ngemural lagi.' });
        await redis([['HSET', 'mural', id, JSON.stringify({ u, img: b.img, ts: Date.now() })]]); return send(res, 200, { ok: true }) }
      if (ga === 'mainLukis' && req.method === 'GET') { const [L] = await redis([['LRANGE', 'lukis', '0', '23']]); return send(res, 200, { ok: true, lukis: parseL(L) }) }
      if (ga === 'mainLukis') { const b = body0(), u = auth(b); if (!u) return send(res, 200, { ok: false, msg: 'Masuk pakai akun dulu.' }); if (await belumCek(u)) return send(res, 200, TAHAN); if (!gbrOk(b.img, 60000)) return send(res, 200, { ok: false, msg: 'Lukisannya kegedean.' });
        const [rl] = await redis([['SET', 'lukisrl:' + u, '1', 'NX', 'EX', '60']]); if (rl !== 'OK') return send(res, 200, { ok: false, msg: 'Tunggu sebentar sebelum majang lagi.' });
        await redis([['LPUSH', 'lukis', JSON.stringify({ id: Date.now().toString(36), u, img: b.img, cap: saring(b.cap, 60), ts: Date.now() })], ['LTRIM', 'lukis', '0', '29']]); return send(res, 200, { ok: true }) }
      if (ga === 'mainKriya') { const b = body0(), u = auth(b); if (!u) return send(res, 200, { ok: false, msg: 'Masuk pakai akun dulu.' }); if (await belumCek(u)) return send(res, 200, TAHAN);
        if (b.do === 'ambil') { const id = String(b.id || '').slice(0, 30); const [v] = await redis([['HGET', 'kriya', id]]); let o = null; try { o = JSON.parse(v) } catch (e) { } if (!o || o.u !== u) return send(res, 200, { ok: false, msg: 'Itu bukan punya lo.' }); await redis([['HDEL', 'kriya', id]]); return send(res, 200, { ok: true, k: o.k }) }
        const k = String(b.k || ''); if (!['lampuk', 'bangkuk', 'potk'].includes(k)) return send(res, 200, { ok: false, msg: 'Barang ini gak bisa dipasang.' });
        const x = +b.x, z = +b.z; if (!(x >= 17 && x <= 47 && z >= -1 && z <= 12)) return send(res, 200, { ok: false, msg: 'Pasangnya di jalan atau alun-alun kota ya.' });
        const [K] = await redis([['HGETALL', 'kriya']]); const all = Object.entries(hjs(K)); const mine = all.filter(([, o]) => o.u === u).sort((a, b2) => a[1].ts - b2[1].ts);
        if (all.some(([, o]) => Math.hypot(o.x - x, o.z - z) < 1.1)) return send(res, 200, { ok: false, msg: 'Terlalu deket sama karya lain. Geser dikit.' });
        if (all.length >= 80 && !mine.length) return send(res, 200, { ok: false, msg: 'Kota lagi penuh karya. Coba lagi nanti.' });
        const cmd = []; let balik = null; if (mine.length >= 3) { cmd.push(['HDEL', 'kriya', mine[0][0]]); balik = mine[0][1].k }
        const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 5); cmd.push(['HSET', 'kriya', id, JSON.stringify({ u, k, x: Math.round(x * 100) / 100, z: Math.round(z * 100) / 100, ts: Date.now() })]); await redis(cmd); return send(res, 200, { ok: true, id, balik }) }
      if (ga === 'mainLayar') { const b = body0(), u = auth(b); if (!u) return send(res, 200, { ok: false, msg: 'Masuk pakai akun dulu.' }); if (await belumCek(u)) return send(res, 200, TAHAN); const ids = (Array.isArray(b.ids) ? b.ids : []).map(String).slice(0, 6); if (ids.length < 2) return send(res, 200, { ok: false, msg: 'Pilih minimal 2 gambar.' });
        const [rl, F, L] = await redis([['SET', 'layarrl:' + u, '1', 'NX', 'EX', '300'], ['LRANGE', 'foto', '0', '29'], ['LRANGE', 'lukis', '0', '29']]); if (rl !== 'OK') return send(res, 200, { ok: false, msg: 'Tunggu 5 menit sebelum nyusun tayangan lagi.' });
        const pool = parseL(F).concat(parseL(L)); const slide = ids.map(id => pool.find(o => o.id === id)).filter(Boolean).map(o => ({ img: o.img, u: o.u, cap: o.cap || '' })); if (slide.length < 2) return send(res, 200, { ok: false, msg: 'Gambarnya udah gak ada.' });
        await redis([['SET', 'layar', JSON.stringify({ u, judul: saring(b.judul || 'Tayangan Kota', 40), slide, ts: Date.now() })]]); return send(res, 200, { ok: true }) }
      if (ga === 'mainFoto' && req.method === 'GET') { const [L] = await redis([['LRANGE', 'foto', '0', '29']]); return send(res, 200, { ok: true, foto: parseL(L) }) }
      if (ga === 'mainFoto') { const b = body0(), u = auth(b); if (!u) return send(res, 200, { ok: false, msg: 'Masuk pakai akun dulu.' }); if (await belumCek(u)) return send(res, 200, TAHAN); const img = String(b.img || ''); if (!img.startsWith('data:image/jpeg') || img.length > 70000) return send(res, 200, { ok: false, msg: 'Fotonya kegedean.' });
        const [rl] = await redis([['SET', 'fotorl:' + u, '1', 'NX', 'EX', '90']]); if (rl !== 'OK') return send(res, 200, { ok: false, msg: 'Tunggu sebentar sebelum majang foto lagi.' });
        await redis([['LPUSH', 'foto', JSON.stringify({ id: Date.now().toString(36), u, img, cap: saring(b.cap, 80), b: Math.max(1, Math.min(5, b.b | 0)), ts: Date.now() })], ['LTRIM', 'foto', '0', '29']]); return send(res, 200, { ok: true }) }
      if (ga === 'mainPulih') { const b = body0(); const gu = String(b.u || '').trim().replace(/^@/, '').toLowerCase().slice(0, 40), f = String(b.f || '').trim().toLowerCase().replace(/\s+/g, '-'), pin = String(b.pin || '');
        if (!gu || !f || !/^\d{4}$/.test(pin)) return send(res, 200, { ok: false, msg: 'Isi username, kode pemulihan, dan kode 4 angka baru.' });
        const [h, gagal] = await redis([['HGET', 'mainpulih', gu], ['GET', 'pulihfail:' + gu]]); if (+gagal >= 6) return send(res, 200, { ok: false, msg: 'Kebanyakan salah. Coba lagi 1 jam lagi.' });
        if (!h || h !== crypto.createHash('sha256').update('ks-pulih:' + gu + ':' + f).digest('hex')) { await redis([['INCR', 'pulihfail:' + gu], ['EXPIRE', 'pulihfail:' + gu, '3600']]); return send(res, 200, { ok: false, msg: 'Kode pemulihan salah.' }) }
        await redis([['HSET', 'mainpin', gu, crypto.createHash('sha256').update('kotaseni-main:' + gu + ':' + pin).digest('hex')], ['DEL', 'mainfail:' + gu], ['DEL', 'pulihfail:' + gu]]); return send(res, 200, { ok: true }) }
      if (ga === 'mainPulihBaru') { const b = body0(), u = auth(b); if (!u) return send(res, 200, { ok: false, msg: 'Masuk dulu.' }); const KATA = ['gitar', 'kuas', 'mangga', 'senja', 'piano', 'biola', 'kanvas', 'drum', 'kopi', 'pelangi', 'bambu', 'wortel', 'labu', 'bintang', 'ombak', 'gunung', 'melati', 'kamera', 'tinta', 'nada'];
        const f = [0, 1, 2].map(() => KATA[crypto.randomInt(KATA.length)]).join('-') + '-' + (10 + crypto.randomInt(90)); await redis([['HSET', 'mainpulih', u, crypto.createHash('sha256').update('ks-pulih:' + u + ':' + f).digest('hex')]]); return send(res, 200, { ok: true, f }) }
      if (ga === 'mainBug') { const b = body0(); const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0]; const [rl] = await redis([['SET', 'bugrl:' + ip, '1', 'NX', 'EX', '30']]); if (rl !== 'OK') return send(res, 200, { ok: false, msg: 'Tunggu sebentar sebelum lapor lagi.' });
        const g = String(b.gambar || ''); const o = { id: Date.now().toString(36), u: String(b.u || 'tamu').slice(0, 40), t: String(b.t || '').slice(0, 600), info: String(b.info || '').slice(0, 800), gambar: g.startsWith('data:image/jpeg') && g.length < 160000 ? g : '', ts: Date.now() };
        await redis([['LPUSH', 'bug', JSON.stringify(o)], ['LTRIM', 'bug', '0', '59']]); return send(res, 200, { ok: true }) }
      if (ga === 'mainEv') { const b = body0(); const e = String(b.e || '').replace(/[^a-z0-9_]/gi, '').slice(0, 24); const id = String(b.id || '').replace(/[^a-z0-9_.-]/gi, '').slice(0, 40); if (!e || !id) return send(res, 200, { ok: false });
        const t = tglJkt(); const [ad] = await redis([['SADD', 'ev:' + t + ':' + e, id], ['EXPIRE', 'ev:' + t + ':' + e, EXP]]); return send(res, 200, { ok: true }) }
      if (ga === 'mainCorong') { const L = ['buka', 'masuk', 'avatar', 'tut1', 'tut2', 'tut3', 'tut4', 'tut5', 'tut6', 'tutok', 'kota', 'seni', 'hari2', 'hari3', 'hari7']; const out = []; for (let d = 6; d >= 0; d--) { const t = tglJkt(d); const r = await redis(L.map(e => ['SCARD', 'ev:' + t + ':' + e])); out.push({ tgl: t, n: Object.fromEntries(L.map((e, i) => [e, +r[i] || 0])) }) } return send(res, 200, { ok: true, langkah: L, hari: out }) }
      if (ga === 'mainPasar' && req.method === 'GET') { const [h] = await redis([['HGETALL', 'pasar']]); const L = [];
        for (let i = 0; i < (h || []).length; i += 2) { try { L.push(Object.assign({ id: h[i] }, JSON.parse(h[i + 1]))) } catch (e) {} }
        const fu = String(q0.get('u') || '').toLowerCase().slice(0, 40); L.sort((a, b) => b.ts - a.ts); return send(res, 200, { ok: true, jual: (fu ? L.filter(o => o.u === fu) : L).slice(0, 60) }) }
      if (ga === 'mainJual') { const b = body0(), u = auth(b); if (!u) return send(res, 200, { ok: false, msg: 'Masuk pakai akun dulu.' });
        const k = b.k, n = Math.max(1, Math.min(99, b.n | 0)), h = Math.max(1, Math.min(99999, b.h | 0)); if (!JUAL_OK.includes(k)) return send(res, 200, { ok: false, msg: 'Barang ini nggak bisa dijual di pasar.' });
        const [cnt] = await redis([['SCARD', 'pasarby:' + u]]); if (+cnt >= 5) return send(res, 200, { ok: false, msg: 'Maksimal 5 lapak. Batalin salah satu dulu.' });
        const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
        await redis([['HSET', 'pasar', id, JSON.stringify({ u, k, n, h, ts: Date.now() })], ['SADD', 'pasarby:' + u, id]]); return send(res, 200, { ok: true, id }) }
      if (ga === 'mainBeli' || ga === 'mainBatal') { const b = body0(), u = auth(b), id = String(b.id || '').slice(0, 20); if (!u || !id) return send(res, 200, { ok: false, msg: 'Masuk pakai akun dulu.' });
        const [v] = await redis([['HGET', 'pasar', id]]); let o = null; try { o = v ? JSON.parse(v) : null } catch (e) {} if (!o) return send(res, 200, { ok: false, msg: 'Barangnya udah laku.' });
        if (ga === 'mainBeli' && o.u === u) return send(res, 200, { ok: false, msg: 'Itu lapak lo sendiri.' }); if (ga === 'mainBatal' && o.u !== u) return send(res, 200, { ok: false });
        const [del] = await redis([['HDEL', 'pasar', id]]); if (+del !== 1) return send(res, 200, { ok: false, msg: 'Barangnya udah laku.' });
        const c = [['SREM', 'pasarby:' + o.u, id]]; if (ga === 'mainBeli') c.push(['INCRBY', 'pasarduit:' + o.u, String(o.h)], ['LPUSH', 'pasarlog:' + o.u, '@' + u + ' beli ' + o.n + ' ' + o.k + ' (💰' + o.h + ')'], ['LTRIM', 'pasarlog:' + o.u, '0', '19']);
        await redis(c); return send(res, 200, { ok: true, k: o.k, n: o.n, h: o.h }) }
      if (ga === 'mainKoleksi') { const b = body0(), u = auth(b); if (!u) return send(res, 200, { ok: false });
        const [uang, log, , bt] = await redis([['GETDEL', 'pasarduit:' + u], ['LRANGE', 'pasarlog:' + u, '0', '9'], ['DEL', 'pasarlog:' + u], ['LRANGE', 'bantu:' + u, '0', '49'], ['DEL', 'bantu:' + u]]);
        const bantu = (bt || []).map(x => { try { return JSON.parse(x) } catch (e) { return null } }).filter(Boolean); return send(res, 200, { ok: true, uang: +uang || 0, log: log || [], bantu }) }
      if (ga === 'mainBantu') { const b = body0(), u = auth(b), t = String(b.t || '').toLowerCase().slice(0, 40); if (!u || !t || t === u) return send(res, 200, { ok: false });
        const idx = (Array.isArray(b.idx) ? b.idx : []).map(i => i | 0).filter(i => i >= 0 && i < 192).slice(0, 20); if (!idx.length) return send(res, 200, { ok: false });
        const k = b.k === 'bersih' ? 'bersih' : 'siram'; await redis([['RPUSH', 'bantu:' + t, JSON.stringify({ u, idx, k })], ['LTRIM', 'bantu:' + t, '-50', '-1'], ['EXPIRE', 'bantu:' + t, String(86400 * 2)]]); return send(res, 200, { ok: true }) }
      if (ga === 'mainJuara') { const d = new Date(Date.now() + 7 * 3600e3); const i = (d.getUTCDay() + 6) % 7; const wk = new Date(d.getTime() - (i + 7) * 864e5).toISOString().slice(0, 10);
        const [c] = await redis([['GET', 'pamjuara:' + wk]]); if (c) { res.setHeader('Cache-Control', 'public, max-age=300'); return send(res, 200, { ok: true, minggu: wk, juara: JSON.parse(c) }) }
        const [h] = await redis([['HGETALL', 'pameran:' + wk]]); const ent = []; for (let k = 0; k < (h || []).length; k += 2) { try { ent.push(Object.assign({ u: h[k] }, JSON.parse(h[k + 1]))) } catch (e) {} }
        const lk = ent.length ? await redis(ent.map(e => ['SCARD', 'pamlike:' + wk + ':' + e.u])) : []; ent.forEach((e, k) => e.likes = +lk[k] || 0);
        const top = ent.filter(e => e.likes > 0).sort((a, b) => b.likes - a.likes || a.ts - b.ts).slice(0, 3).map(e => ({ u: e.u, k: e.k, likes: e.likes }));
        await redis([['SET', 'pamjuara:' + wk, JSON.stringify(top), 'EX', String(86400 * 30)]]); return send(res, 200, { ok: true, minggu: wk, juara: top }) }
      // ----- kompleks per blok + main ke lahan warga -----
      // ---------- 🏘️ rumah tetap di kompleks: 250 rumah per cluster seni ----------
      const RCL = ['baru', 'musik', 'lukis', 'kriya', 'foto', 'editor', 'ilustrator'], RMAX = 250;
      if (ga === 'mainGaleri' && req.method === 'GET') { const g = String(q0.get('t') || '').toLowerCase().slice(0, 40); const [n] = await redis([['SCARD', 'galerisuka:' + g]]); return send(res, 200, { ok: true, n: +n || 0 }) }
      if (ga === 'mainGaleri') { const b = body0(), u = auth(b); if (!u) return send(res, 200, { ok: false, msg: 'Masuk pakai akun dulu.' }); const g = String(b.t || '').toLowerCase().replace(/[^a-z0-9._]/g, '').slice(0, 40); if (!g || g === u) return send(res, 200, { ok: false, msg: 'Nggak bisa.' });
        const [ad, n] = await redis([['SADD', 'galerisuka:' + g, u], ['SCARD', 'galerisuka:' + g]]); return send(res, 200, { ok: true, baru: !!+ad, n: +n || 0 }) }
      if (ga === 'mainHias') { const b = body0(), u = auth(b); if (!u) return send(res, 200, { ok: false, msg: 'Masuk pakai akun dulu.' }); const h = b.hias || {}, hx = c => /^#[0-9a-f]{6}$/i.test(c || '') ? c : '';
        const PG = ['putih', 'kayu', 'bambu', 'bata', 'semak', 'none'], TM = ['bunga', 'pohon', 'lampu', 'kolam', 'patung', 'bangku', 'kotaksurat', 'ayunan'];
        const o = { cat: hx(h.cat), atap: hx(h.atap), pintu: hx(h.pintu), pagar: PG.includes(h.pagar) ? h.pagar : '', taman: (Array.isArray(h.taman) ? h.taman : []).slice(0, 3).map(x => TM.includes(x) ? x : ''), galeri: (Array.isArray(h.galeri) ? h.galeri : []).slice(0, 3).map(x => /^[a-z]{2,16}$/.test(x || '') ? x : '') };
        await redis([['HSET', 'rumahhias', u, JSON.stringify(o)]]); return send(res, 200, { ok: true }) }
      if (ga === 'mainRumah' && req.method === 'GET') { const cl = q0.get('cl');
        if (cl) { if (!RCL.includes(cl)) return send(res, 200, { ok: false }); const [h] = await redis([['HGETALL', 'rumah:' + cl]]); const isi = {}; for (let i = 0; i < (h || []).length; i += 2) isi[h[i]] = h[i + 1]; // rumah warga yang 30 hari nggak main dilepas (cek sehari sekali per cluster)
          { const [ok1, mulai] = await redis([['SET', 'rumahbersih:' + cl, '1', 'NX', 'EX', '86400'], ['SET', 'lsmulai', String(Date.now()), 'NX', 'GET']]); const m0 = +mulai || Date.now(); const ns = Object.keys(isi);
            if (ok1 === 'OK' && Date.now() - m0 > 30 * 864e5 && ns.length) { const ex = await redis(ns.map(n => ['EXISTS', 'lastseen:' + isi[n]])); const lepas = ns.filter((n, i) => !+ex[i]);
              if (lepas.length) { await redis(lepas.flatMap(n => [['HDEL', 'rumah:' + cl, n], ['HDEL', 'rumahku', isi[n]]])); lepas.forEach(n => delete isi[n]) } } } const us = [...new Set(Object.values(isi))]; const hias = {}; if (us.length) { const [hv] = await redis([['HMGET', 'rumahhias', ...us]]); us.forEach((x, i) => { try { if (hv && hv[i]) hias[x] = JSON.parse(hv[i]) } catch (e) {} }) } return send(res, 200, { ok: true, isi, hias }) }
        const u = String(q0.get('u') || '').toLowerCase().slice(0, 40); const cmd = RCL.map(c => ['HLEN', 'rumah:' + c]); if (u) cmd.push(['HGET', 'rumahku', u]); const r = await redis(cmd); const jml = {}; RCL.forEach((c, i) => jml[c] = +r[i] || 0); return send(res, 200, { ok: true, jml, mine: u ? (r[RCL.length] || null) : null }) }
      if (ga === 'mainRumah') { const b = body0(), u = auth(b); if (!u) return send(res, 200, { ok: false, msg: 'Masuk pakai akun dulu.' }); const cl = String(b.cl || ''), n = b.n | 0;
        if (!RCL.includes(cl) || n < 0 || n >= RMAX) return send(res, 200, { ok: false, msg: 'Rumahnya nggak ada.' });
        const [ms, old] = await redis([['HGET', 'mainseni', u], ['HGET', 'rumahku', u]]); const seni = ms && ms !== 'baru' ? ms : (RCL.includes(b.seni) ? b.seni : 'baru');
        if (cl !== seni) return send(res, 200, { ok: false, msg: 'Rumah lo harus di cluster seni lo.' });
        if (old === cl + ':' + n) return send(res, 200, { ok: true, sama: true });
        const [ok] = await redis([['HSETNX', 'rumah:' + cl, String(n), u]]); if (!+ok) return send(res, 200, { ok: false, msg: 'Yah, rumah ini barusan ditempatin orang. Pilih yang lain ya.' });
        if (old) { const [oc, on] = String(old).split(':'); const [cur] = await redis([['HGET', 'rumah:' + oc, on]]); if (cur === u) await redis([['HDEL', 'rumah:' + oc, on]]) }
        await redis([['HSET', 'rumahku', u, cl + ':' + n]]); return send(res, 200, { ok: true, pindah: !!old, dariBaru: !!old && String(old).startsWith('baru:') }) }
      if (ga === 'mainKompleks') { const [h] = await redis([['HGETALL', 'mainseni']]); const blok = {}, n = {};
        for (let i = 0; i < (h || []).length; i += 2) { const b = h[i + 1] || 'baru'; (blok[b] = blok[b] || []).push(h[i]); n[b] = (n[b] || 0) + 1 }
        for (const b in blok) blok[b] = blok[b].slice(-200); res.setHeader('Cache-Control', 'public, max-age=30'); return send(res, 200, { ok: true, blok, n }) }
      if (ga === 'mainLihat') { const t = String(q0.get('u') || '').toLowerCase().slice(0, 40); if (!t) return send(res, 200, { ok: false });
        const [st, lk] = await redis([['GET', 'main:' + t], ['SCARD', 'lahanlike:' + t]]); let o = null; try { o = st ? JSON.parse(st) : null } catch (e) {}
        if (!o || !Array.isArray(o.tiles)) return send(res, 200, { ok: false });
        const tiles = o.tiles.map(T => ({ t: T.t || '', hp: +T.hp || 0, til: T.til ? 1 : 0, wet: T.wet ? 1 : 0, c: T.c && typeof T.c.k === 'string' ? { k: T.c.k, age: +T.c.age || 0, ripe: T.c.ripe ? 1 : 0, w: +T.c.w || 0 } : null }));
        const str = (a, n) => (Array.isArray(a) ? a : []).filter(x => typeof x === 'string' && /^[a-z0-9_]{1,24}$/.test(x)).slice(0, n);
        res.setHeader('Cache-Control', 'public, max-age=30'); return send(res, 200, { ok: true, u: t, tiles, seni: o.seni || '', rumah: o.rumah || 1, likes: +lk || 0, kandang: o.kandang ? 1 : 0, ayam: Math.min(12, +o.ayam || 0), telur: Math.min(99, +o.telurSiap || 0), perabot: str(o.perabot, 20), pajang: str(o.pajang, 9), day: +o.day || 1 }) }
      if (ga === 'mainSukaLahan') { const b = body0(), u = auth(b), t = String(b.t || '').toLowerCase().slice(0, 40); if (!u || !t || t === u) return send(res, 200, { ok: false });
        const [ad] = await redis([['SADD', 'lahanlike:' + t, u]]); if (+ad === 1) await redis([['ZINCRBY', 'lomba:' + mingguKey(0), '5', t], ['EXPIRE', 'lomba:' + mingguKey(0), String(86400 * 40)]]); return send(res, 200, { ok: true, baru: +ad === 1 }) }
      // ----- 🏆 lomba lahan mingguan: poin = hasil panen + 5 per like pengunjung, reset Senin 00.00 WIB -----
      if (ga === 'mainLomba') { const wk = mingguKey(0), wl = mingguKey(1);
        if (req.method === 'POST') { const b = body0(), u = auth(b); if (!u) return send(res, 200, { ok: false }); const n = Math.max(0, Math.min(40, b.panen | 0)); if (!n) return send(res, 200, { ok: true });
          const dk = 'lombapn:' + u + ':' + tglJkt(); const [sd] = await redis([['INCRBY', dk, String(n)], ['EXPIRE', dk, '172800']]); if (+sd > 400) return send(res, 200, { ok: true, max: 1 });
          await redis([['ZINCRBY', 'lomba:' + wk, String(n), u], ['EXPIRE', 'lomba:' + wk, String(86400 * 40)]]); return send(res, 200, { ok: true }) }
        const u = String(q0.get('u') || '').toLowerCase().slice(0, 40);
        const [top, lalu, sk, rk] = await redis([['ZREVRANGE', 'lomba:' + wk, '0', '9', 'WITHSCORES'], ['ZREVRANGE', 'lomba:' + wl, '0', '2', 'WITHSCORES'], ['ZSCORE', 'lomba:' + wk, u || '-'], ['ZREVRANK', 'lomba:' + wk, u || '-']]);
        const pr = a => { const o = []; for (let i = 0; i < (a || []).length; i += 2) o.push({ u: a[i], p: Math.round(+a[i + 1]) }); return o };
        const L = pr(lalu); let klaim = null; const ri = L.findIndex(x => x.u === u); if (u && ri >= 0) { const [ck] = await redis([['EXISTS', 'lombaklaim:' + wl + ':' + u]]); if (!+ck) klaim = ri + 1 }
        return send(res, 200, { ok: true, wk, top: pr(top), lalu: L, saya: { p: Math.round(+sk || 0), rank: rk == null ? null : +rk + 1 }, klaim }) }
      if (ga === 'mainLombaKlaim') { const b = body0(), u = auth(b); if (!u) return send(res, 200, { ok: false }); const wl = mingguKey(1);
        const [rk] = await redis([['ZREVRANK', 'lomba:' + wl, u]]); if (rk == null || +rk > 2) return send(res, 200, { ok: false, msg: 'Lo bukan juara minggu lalu' });
        const [ok] = await redis([['SET', 'lombaklaim:' + wl + ':' + u, '1', 'NX', 'EX', String(86400 * 40)]]); if (ok !== 'OK') return send(res, 200, { ok: false, msg: 'Hadiah udah diambil' });
        return send(res, 200, { ok: true, juara: +rk + 1, hadiah: [1000, 600, 300][+rk] }) }
      // ----- 👥 jumlah warga (follower IG + TikTok) buat Panggung Festival, diisi admin -----
      if (ga === 'mainWarga') { const [h] = await redis([['HGETALL', 'wargakota']]); const o = {}; for (let i = 0; i < (h || []).length; i += 2) o[h[i]] = h[i + 1]; res.setHeader('Cache-Control', 'public, max-age=60'); return send(res, 200, { ok: true, ig: +o.ig || 549, tt: +o.tt || 183, band: o.band || '' }) }
      // ----- 📣 aktivitas warga (biar kota kerasa rame) -----
      if (ga === 'mainAktiv' && req.method === 'GET') { const [L, n] = await redis([['LRANGE', 'aktiv', '0', '19'], ['SCARD', 'main:aktif:' + tglJkt()]]); const out = []; for (const x of L || []) { try { out.push(JSON.parse(x)) } catch (e) {} }
        res.setHeader('Cache-Control', 'public, max-age=15'); return send(res, 200, { ok: true, L: out, hariIni: +n || 0 }) }
      if (ga === 'mainAktiv') { const b = body0(), u = auth(b); if (!u) return send(res, 200, { ok: false }); const T = ['karya', 'pesan', 'ikan', 'level', 'harta', 'rumah', 'pajang', 'setor', 'gelar', 'koleksi', 'tampil', 'lomba'];
        const ty = String(b.t || ''); if (!T.includes(ty)) return send(res, 200, { ok: false }); const [rl] = await redis([['SET', 'aktivrl:' + u, '1', 'NX', 'EX', '20']]); if (rl !== 'OK') return send(res, 200, { ok: true, skip: 1 });
        const x = saring(b.x, 40); await redis([['LPUSH', 'aktiv', JSON.stringify({ u, t: ty, x, ts: Date.now() })], ['LTRIM', 'aktiv', '0', '29']]); return send(res, 200, { ok: true }) }
      // ----- 🎟️ kode rahasia dari Instagram -----
      if (ga === 'mainKode') { const b = body0(), u = auth(b); if (!u) return send(res, 200, { ok: false, msg: 'Masuk pakai akun dulu.' });
        const kode = String(b.kode || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 20); const [rl] = await redis([['SET', 'koderl:' + u, '1', 'NX', 'EX', '3']]); if (rl !== 'OK') return send(res, 200, { ok: false, msg: 'Pelan-pelan, tunggu bentar.' });
        const [raw] = await redis([['HGET', 'kodeig', kode]]); let o = null; try { o = raw ? JSON.parse(raw) : null } catch (e) {} if (!o) return send(res, 200, { ok: false, msg: 'Kodenya salah. Cek lagi di Instagram @viralindongid ya!' });
        if (Date.now() > o.sampai) return send(res, 200, { ok: false, msg: 'Yah, kode ini udah kadaluarsa. Pantengin IG buat kode berikutnya!' });
        const [ad, jml] = await redis([['SADD', 'kodepakai:' + kode, u], ['SCARD', 'kodepakai:' + kode], ['EXPIRE', 'kodepakai:' + kode, String(86400 * 90)]]);
        if (!+ad) return send(res, 200, { ok: false, msg: 'Kode ini udah lo pakai.' }); if (+jml > o.maks) { await redis([['SREM', 'kodepakai:' + kode, u]]); return send(res, 200, { ok: false, msg: 'Kuota kode ini udah habis. Lebih cepet next time!' }) }
        return send(res, 200, { ok: true, koin: o.koin || 0, k: o.k || '', n: o.n || 0, ke: +jml }) }
      // ----- 🎁 kado antar warga + 📖 buku tamu -----
      if (ga === 'mainKado') { const b = body0(), u = auth(b); if (!u) return send(res, 200, { ok: false, msg: 'Masuk pakai akun dulu.' });
        if (b.ambil) { const [L] = await redis([['LRANGE', 'kado:' + u, '0', '49'], ['DEL', 'kado:' + u]]); const out = []; for (const x of L || []) { try { out.push(JSON.parse(x)) } catch (e) {} } return send(res, 200, { ok: true, kado: out }) }
        const t = String(b.t || '').toLowerCase().replace(/[^a-z0-9._]/g, '').slice(0, 40), k = String(b.k || '').replace(/[^a-z_]/g, '').slice(0, 20), n = Math.max(1, Math.min(10, b.n | 0)), m = saring(b.m, 60);
        if (!t || t === u || !k) return send(res, 200, { ok: false, msg: 'Kado nggak valid.' }); if (await belumCek(u)) return send(res, 200, TAHAN);
        const [ada] = await redis([['EXISTS', 'main:' + t]]); if (!+ada) return send(res, 200, { ok: false, msg: '@' + t + ' belum main di Kota Seni.' });
        const kk = 'kadon:' + tglJkt() + ':' + u; const [c] = await redis([['INCR', kk], ['EXPIRE', kk, '90000']]); if (+c > 5) return send(res, 200, { ok: false, msg: 'Maks 5 kado sehari. Besok lagi ya!' });
        await redis([['LPUSH', 'kado:' + t, JSON.stringify({ from: u, k, n, m, ts: Date.now() })], ['LTRIM', 'kado:' + t, '0', '49'], ['EXPIRE', 'kado:' + t, W30]]); return send(res, 200, { ok: true, sisa: 5 - c }) }
      if (ga === 'mainTamu' && req.method === 'GET') { const t = String(q0.get('t') || '').toLowerCase().slice(0, 40); const [L] = await redis([['LRANGE', 'tamu:' + t, '0', '29']]); const out = []; for (const x of L || []) { try { out.push(JSON.parse(x)) } catch (e) {} } return send(res, 200, { ok: true, tamu: out }) }
      if (ga === 'mainTamu') { const b = body0(), u = auth(b); if (!u) return send(res, 200, { ok: false, msg: 'Masuk pakai akun dulu.' }); if (await belumCek(u)) return send(res, 200, TAHAN);
        const t = String(b.t || '').toLowerCase().replace(/[^a-z0-9._]/g, '').slice(0, 40), m = saring(b.m, 100); if (!t || t === u || !m) return send(res, 200, { ok: false, msg: 'Tulis pesannya dulu.' });
        const [ban, rl] = await redis([['SISMEMBER', 'chatban', u], ['SET', 'tamurl:' + u + ':' + t, '1', 'NX', 'EX', '3600']]); if (+ban) return send(res, 200, { ok: false, msg: 'Lo lagi dibatasi admin.' }); if (rl !== 'OK') return send(res, 200, { ok: false, msg: 'Udah nulis di sini. Coba lagi 1 jam lagi.' });
        await redis([['LPUSH', 'tamu:' + t, JSON.stringify({ u, m, ts: Date.now() })], ['LTRIM', 'tamu:' + t, '0', '29'], ['EXPIRE', 'tamu:' + t, String(86400 * 90)]]); return send(res, 200, { ok: true }) }
      if (ga === 'mainStat') { // statistik warga aktif Lahanku (angka gabungan saja, tanpa nama)
        const hari = [];for (let d = 13; d >= 0; d--) hari.push(tglJkt(d));
        const cmd = [];for (const h of hari) cmd.push(['SCARD', 'main:aktif:' + h], ['SCARD', 'main:baru:' + h]);
        const r1 = await redis(cmd);
        const cmd2 = [];for (let i = 0; i < hari.length; i++) { const h = hari[i];
          cmd2.push(i >= 1 ? ['SINTER', 'main:baru:' + hari[i - 1], 'main:aktif:' + h] : ['SCARD', 'x'], i >= 7 ? ['SINTER', 'main:baru:' + hari[i - 7], 'main:aktif:' + h] : ['SCARD', 'x']) }
        const r2 = await redis(cmd2);
        const rows = hari.map((h, i) => { const baru = +r1[i * 2 + 1] || 0; const b1 = i >= 1 ? (+r1[(i - 1) * 2 + 1] || 0) : 0, b7 = i >= 7 ? (+r1[(i - 7) * 2 + 1] || 0) : 0;
          const n1 = Array.isArray(r2[i * 2]) ? r2[i * 2].length : 0, n7 = Array.isArray(r2[i * 2 + 1]) ? r2[i * 2 + 1].length : 0;
          return { tgl: h, aktif: +r1[i * 2] || 0, baru, d1: b1 ? Math.round(n1 / b1 * 100) : null, d7: b7 ? Math.round(n7 / b7 * 100) : null } });
        const [total] = await redis([['SCARD', 'mainwarga']]);
        res.setHeader('Cache-Control', 'public, max-age=60');
        return send(res, 200, { ok: true, total: +total || 0, hari: rows }) }
      if (ga === 'mainCek' || ga === 'mainMasuk' || ga === 'main') {
        const host = req.headers['x-forwarded-host'] || req.headers.host || 'kotaseni.vercel.app';
        let bd = req.body; if (typeof bd === 'string') { try { bd = JSON.parse(bd) } catch (e) { bd = {} } } bd = bd || {};
        const gu = String(q0.get('u') || bd.u || '').trim().replace(/^@/, '').toLowerCase().slice(0, 40);
        if (!gu) return send(res, 400, { ok: false, msg: 'Username kosong.' });
        const hp = p => crypto.createHash('sha256').update('kotaseni-main:' + gu + ':' + p).digest('hex');
        const inBuku = async () => { const set = await warga(host); if (set.has(gu)) return { ok: true, lama: true };
          try { const r = await fetch('https://' + host + '/main/warga-baru.json?nc=' + Date.now()); const d = await r.json(); if ((d.baru || []).some(n => String(n).toLowerCase() === gu)) return { ok: true, lama: false } } catch (e) {}
          const [ex] = await redis([['HEXISTS', 'mainpin', gu]]); if (ex) return { ok: true, lama: false }; return { ok: false } };
        const resmi = async () => { const set = await warga(host); if (set.has(gu)) return true; const [ok] = await redis([['SISMEMBER', 'mainok', gu]]); return !!+ok };
        const KATA = ['gitar', 'kuas', 'mangga', 'senja', 'piano', 'biola', 'kanvas', 'drum', 'kopi', 'pelangi', 'bambu', 'wortel', 'labu', 'bintang', 'ombak', 'gunung', 'melati', 'kamera', 'tinta', 'nada'];
        const bikinPulih = async () => { const f = [0, 1, 2].map(() => KATA[crypto.randomInt(KATA.length)]).join('-') + '-' + (10 + crypto.randomInt(90)); await redis([['HSET', 'mainpulih', gu, crypto.createHash('sha256').update('ks-pulih:' + gu + ':' + f).digest('hex')]]); return f };
        const kodeDM = async () => { const [k] = await redis([['HGET', 'mainkode', gu]]); if (k) { await redis([['SADD', 'mainbelum', gu]]); return String(k).split('|')[0] } const kk = String(100000 + crypto.randomInt(900000)); await redis([['HSET', 'mainkode', gu, kk + '|' + Date.now()], ['SADD', 'mainbelum', gu]]); return kk };
        if (ga === 'mainCek') { if (!/^[a-z0-9._]{1,30}$/.test(gu)) return send(res, 200, { ok: false, msg: 'Username IG cuma huruf kecil, angka, titik, garis bawah.' });
          const b = await inBuku(); const [pin] = await redis([['HGET', 'mainpin', gu]]); return send(res, 200, { ok: true, buku: !!b.ok, lama: !!b.lama, pin: !!pin }) }
        const pin = String(bd.pin || ''); if (!/^\d{4}$/.test(pin)) return send(res, 200, { ok: false, msg: 'Kodenya harus 4 angka.' });
        const [cur, fails] = await redis([['HGET', 'mainpin', gu], ['GET', 'mainfail:' + gu]]);
        if (+fails >= 8) return send(res, 200, { ok: false, msg: 'Kebanyakan salah kode. Coba lagi 1 jam lagi, atau DM @viralindongid.' });
        if (ga === 'mainMasuk') {
          if (!cur) { if (!bd.baru) return send(res, 200, { ok: false, msg: 'Kode belum dibuat.' }); if (!/^[a-z0-9._]{1,30}$/.test(gu)) return send(res, 200, { ok: false, msg: 'Username nggak valid.' }); const b = await inBuku(); let rs = await resmi();
            // masa pindah server (Des 2026): pemain lama yang progresnya masih ada di HP langsung lolos verifikasi
            if (!rs && +bd.pindah && Date.now() < Date.parse('2027-01-15')) { rs = true; await redis([['SADD', 'mainok', gu], ['SADD', 'mainpindah', gu]]) }
            if (!rs) { const kd = await kodeDM(); await redis([['HSET', 'mainseni', gu, 'baru'], ['HSET', 'mainpin', gu, hp(pin)], ['SADD', 'mainwarga', gu], ['SADD', 'main:baru:' + tglJkt(), gu], ['EXPIRE', 'main:baru:' + tglJkt(), EXP], ['SADD', 'main:aktif:' + tglJkt(), gu], ['EXPIRE', 'main:aktif:' + tglJkt(), EXP]]); return send(res, 200, { ok: true, s: null, tok: mainTok(gu), verif: false, cek: true, kode: kd, pulih: await bikinPulih() }) }
            const tokBaru = mainTok(gu); await redis([['HSET', 'mainseni', gu, 'baru'], ['HSET', 'mainpin', gu, hp(pin)], ['SADD', 'mainwarga', gu], ['SADD', 'main:baru:' + tglJkt(), gu], ['EXPIRE', 'main:baru:' + tglJkt(), EXP], ['SADD', 'main:aktif:' + tglJkt(), gu], ['EXPIRE', 'main:aktif:' + tglJkt(), EXP]]); return send(res, 200, { ok: true, s: null, tok: tokBaru, verif: !!b.ok, pulih: await bikinPulih() }) }
          if (cur !== hp(pin)) { await redis([['INCR', 'mainfail:' + gu], ['EXPIRE', 'mainfail:' + gu, '3600']]); return send(res, 200, { ok: false, msg: 'Kode salah. Lupa? DM @viralindongid.' }) }
          const [bku] = await redis([['SISMEMBER', 'mainbeku', gu]]); if (+bku) return send(res, 200, { ok: false, beku: true, msg: 'Akun ini dibekuin admin. DM @viralindongid kalau ini salah.' });
          const cekIni = !(await resmi()); const kdIni = cekIni ? await kodeDM() : null;
          const [st] = await redis([['GET', 'main:' + gu], ['SADD', 'main:aktif:' + tglJkt(), gu], ['EXPIRE', 'main:aktif:' + tglJkt(), EXP]]); let s0 = null; try { s0 = st ? JSON.parse(st) : null } catch (e) { s0 = null }
          const bk = await inBuku(); if (bk.ok && !cekIni) await redis([['SREM', 'mainbelum', gu]]);
          const [ph] = await redis([['HEXISTS', 'mainpulih', gu]]); const pulih = +ph ? null : await bikinPulih();
          return send(res, 200, { ok: true, s: s0, tok: mainTok(gu), verif: !cekIni && !!bk.ok, cek: cekIni, kode: kdIni, pulih }) }
        if (ga === 'main' && req.method === 'POST') {
          if (!cur || cur !== hp(pin)) return send(res, 200, { ok: false, msg: 'Kode salah.' });
          const s = bd.s; const js = JSON.stringify(s || null); if (js.length > 120000) return send(res, 200, { ok: false, msg: 'Simpanan terlalu besar.' });
          // cek wajar: hari tidak mundur, uang masuk akal, lahan 16×12
          const day = s && +s.day, money = s && +s.money;
          if (!s || !Number.isInteger(day) || day < 1 || day > 5000 || !Number.isFinite(money) || money < 0 || !Array.isArray(s.tiles) || s.tiles.length !== 192)
            return send(res, 200, { ok: false, msg: 'Simpanan nggak valid.' });
          if (money > 1000 + day * 8000) return send(res, 200, { ok: false, msg: 'Uangnya nggak masuk akal, simpanan ditolak.' });
          const [old] = await redis([['GET', 'main:' + gu]]); let o = null; try { o = old ? JSON.parse(old) : null } catch (e) { o = null }
          const inv = s.inv && typeof s.inv === 'object' ? s.inv : {}; if (Object.keys(inv).length > 120 || Object.values(inv).some(v => !(v >= 0 && v <= 9999))) return send(res, 200, { ok: false, msg: 'Isi tas nggak wajar, simpanan ditolak.' });
          if (o && Number.isFinite(+o.money) && money - +o.money > 30000) return send(res, 200, { ok: false, msg: 'Uang naik nggak wajar, simpanan ditolak.' });
          if (o && o.inv && typeof o.inv === 'object') { const dd = Math.max(0, day - (+o.day || day)); const batas = 250 + dd * 400; let naik = 0; const mig = s.biji && !o.biji; for (const k in inv) if (!(mig && /_b$/.test(k))) naik += Math.max(0, (+inv[k] || 0) - (+o.inv[k] || 0)); if (naik > batas) { await redis([['LPUSH', 'curang', JSON.stringify({ u: gu, naik, batas, ts: Date.now() })], ['LTRIM', 'curang', '0', '99']]); return send(res, 200, { ok: false, msg: 'Isi tas naik nggak wajar, simpanan ditolak.' }) } }
          if (o && +o.day > day) return send(res, 200, { ok: false, old: true, msg: 'Ada simpanan yang lebih baru (Hari ' + o.day + '). Muat ulang buat lanjut dari sana.' });
          await redis([['SET', 'main:' + gu, js], ['ZADD', 'mainhari', String((bd.s && bd.s.day) || 0), gu], ['HSET', 'mainseni', gu, ['musik', 'lukis', 'kriya', 'foto', 'editor', 'ilustrator'].includes(s.seni) ? s.seni : 'baru'], ['SADD', 'main:aktif:' + tglJkt(), gu], ['EXPIRE', 'main:aktif:' + tglJkt(), EXP], ['SET', 'lastseen:' + gu, String(Date.now()), 'EX', String(86400 * 30)]]); return send(res, 200, { ok: true }) }
        return send(res, 400, { ok: false });
      }
    }
    if (req.method === 'GET') {
      const q = new URL(req.url, 'http://x').searchParams;
      if (q.get('a') === 'top') {
        const [rows] = await redis([['ZREVRANGE', 'papan:exp', '0', '9', 'WITHSCORES']]);
        const top = [];
        for (let i = 0; i < (rows || []).length; i += 2) top.push({ u: rows[i], exp: +rows[i + 1], level: level(+rows[i + 1]) });
        res.setHeader('Cache-Control', 'public, max-age=30');
        return send(res, 200, { top });
      }
      if (q.get('a') === 'online') { // warga yang sedang main (posisi terakhir < 30 detik)
        if (onlineCache.at && Date.now() - onlineCache.at < 3000) return send(res, 200, onlineCache.body);
        const now = Date.now();
        const [, us] = await redis([['ZREMRANGEBYSCORE', 'online', '-inf', String(now - 60000)], ['ZRANGEBYSCORE', 'online', String(now - 30000), '+inf']]);
        let list = [];
        if (us && us.length) {
          const [vals] = await redis([['MGET', ...us.slice(0, 60).map(u => 'pos:' + u)]]);
          list = (vals || []).map((v, i) => { try { return v ? Object.assign({ u: us[i] }, JSON.parse(v)) : null } catch (e) { return null } }).filter(Boolean);
        }
        const body = { online: list, n: list.length };
        onlineCache = { at: Date.now(), body };
        return send(res, 200, body);
      }
      if (q.get('a') === 'lemas') { // warga yang lemas (lapar/energi habis): tampil duduk lesu di depan rumah
        if (lemasCache.body && Date.now() - lemasCache.at < 60000) return send(res, 200, lemasCache.body);
        const [us] = await redis([['SMEMBERS', 'needu']]);
        let list = [];
        if (us && us.length) {
          const L = us.slice(0, 800); const [vals] = await redis([['MGET', ...L.map(x => 'need:' + x)]]);
          (vals || []).forEach((v, i) => { if (!v) return; const n = needNow(v); if (!n.zz && isLemas(n)) list.push(L[i]) });
        }
        const d = new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 10);
        const [sm] = list.length ? await redis([['HGETALL', 'smg:' + d]]) : [[]];
        const cnt = {}; for (let i = 0; i < (sm || []).length; i += 2) cnt[sm[i]] = +sm[i + 1];
        const body = { lemas: list, semangat: cnt }; lemasCache = { at: Date.now(), body };
        res.setHeader('Cache-Control', 'public, max-age=30');
        return send(res, 200, body);
      }
      if (q.get('a') === 'toko') { res.setHeader('Cache-Control', 'public, max-age=300'); return send(res, 200, { gratis: PERABOT_GRATIS, toko: TOKO }) }
      if (q.get('a') === 'rumah') { // dekorasi rumah warga (publik, hanya baca)
        const ru = String(q.get('u') || '').toLowerCase().replace(/[^a-z0-9._]/g, '').slice(0, 40);
        if (!ru) return send(res, 400, { error: 'Username tidak valid.' });
        const [v] = await redis([['GET', 'rumah:' + ru]]);
        res.setHeader('Cache-Control', 'public, max-age=10');
        let deco = null; try { deco = v ? JSON.parse(v) : null } catch (e) { deco = null }
        return send(res, 200, { deco });
      }
      if (q.get('a') === 'prof') { // profesi pilihan warga (publik): { u: 'musik:gitaris' }
        const [rows] = await redis([['HGETALL', 'prof']]);
        const map = {};
        if (Array.isArray(rows)) for (let i = 0; i < rows.length; i += 2) map[rows[i]] = rows[i + 1];
        else if (rows && typeof rows === 'object') Object.assign(map, rows);
        res.setHeader('Cache-Control', 'public, max-age=20');
        return send(res, 200, { prof: map });
      }
      if (q.get('a') === 'look') { // tampilan avatar pilihan warga (publik): { u: 'kulit:rambut:warnaRambut' }
        const [rows] = await redis([['HGETALL', 'look']]);
        const map = {};
        if (Array.isArray(rows)) for (let i = 0; i < rows.length; i += 2) map[rows[i]] = rows[i + 1];
        else if (rows && typeof rows === 'object') Object.assign(map, rows);
        res.setHeader('Cache-Control', 'public, max-age=20');
        return send(res, 200, { look: map });
      }
      if (q.get('a') === 'tidur') { // warga yang sedang tidur di rumahnya
        const now = Date.now();
        const [, us] = await redis([['ZREMRANGEBYSCORE', 'tidur', '-inf', String(now)], ['ZRANGEBYSCORE', 'tidur', String(now), '+inf']]);
        res.setHeader('Cache-Control', 'public, max-age=15');
        return send(res, 200, { tidur: us || [] });
      }
      if (q.get('a') === 'lomba') { // klasemen Lomba Kawasan minggu ini + juara minggu lalu
        res.setHeader('Cache-Control', 'public, max-age=30');
        if (lombaCache.body && Date.now() - lombaCache.at < 45000) return send(res, 200, lombaCache.body);
        const host = req.headers['x-forwarded-host'] || req.headers.host || 'kotaseni.vercel.app';
        await warga(host);
        const [prow] = await redis([['HGETALL', 'prof']]);
        const prof = {};
        if (Array.isArray(prow)) for (let i = 0; i < prow.length; i += 2) prof[prow[i]] = prow[i + 1];
        else if (prow && typeof prow === 'object') Object.assign(prof, prow);
        const ws = wkStart(), list = wargaCache.list || [];
        const kini = await lombaWeek(ws, list, prof), lalu = await lombaWeek(ws - 7 * 864e5, list, prof);
        const body = { wk: wkId(), mulai: ws, akhir: ws + 7 * 864e5, poin: LP, kawasan: kini, juaraLalu: wkId(ws - 7 * 864e5) >= LOMBA_MULAI && lalu[0] && lalu[0].poin > 0 ? { k: lalu[0].k, poin: lalu[0].poin } : null };
        lombaCache = { at: Date.now(), body };
        return send(res, 200, body);
      }
      if (q.get('a') === 'vote') { // Voting Gedung minggu ini + pemenang minggu lalu
        const W = voteWin(), now = Date.now();
        const hasil = await voteHasil(W.wk);
        const lw = wkId(wkStart() - 7 * 864e5);
        const lalu = await voteHasil(lw);
        const top = lalu.total ? lalu.opsi.slice().sort((a, b) => b.v - a.v)[0] : null;
        const vu = String(q.get('u') || '').toLowerCase().replace(/[^a-z0-9._]/g, '').slice(0, 40);
        let pilihan = null; if (vu) { const [m] = await redis([['HGET', 'vote:' + W.wk, vu]]); pilihan = m || null }
        res.setHeader('Cache-Control', 'private, max-age=5');
        return send(res, 200, { wk: W.wk, buka: W.buka, tutup: W.tutup, status: now < W.buka ? 'belum' : now < W.tutup ? 'buka' : 'selesai', opsi: hasil.opsi, total: hasil.total, pilihan, lalu: top ? { id: top.id, nm: top.nm, ic: top.ic, v: top.v, total: lalu.total } : null, poin: LP.vote });
      }
      if (q.get('a') === 'fest') { // status Festival Malam Minggu + warga yang hadir
        const F = festWin(), now = Date.now();
        const [n, us] = await redis([['SCARD', 'fest:' + F.tgl], ['SMEMBERS', 'fest:' + F.tgl]]);
        res.setHeader('Cache-Control', 'public, max-age=10');
        return send(res, 200, { tgl: F.tgl, mulai: F.mulai, akhir: F.akhir, aktif: now >= F.mulai && now < F.akhir, n: +n || 0, hadir: (us || []).slice(0, 40), koin: FEST_KOIN, poin: LP.fest });
      }
      if (q.get('a') === 'karya') { // daftar karya yang sudah disetujui (publik)
        const [ids] = await redis([['LRANGE', 'karya:ok', '0', '39']]);
        const list = (await karyaMetas(ids)).map(k => ({ id: k.id, u: k.u, jenis: k.jenis, judul: k.judul, link: k.link || '', t: k.t, ok: k.ok }));
        res.setHeader('Cache-Control', 'public, max-age=30');
        return send(res, 200, { karya: list });
      }
      if (q.get('a') === 'karyaImg') { // gambar karya yang sudah disetujui
        const id = String(q.get('id') || '').replace(/[^a-z0-9]/g, '').slice(0, 24);
        const [m, img] = await redis([['GET', 'karya:' + id], ['GET', 'karyaimg:' + id]]);
        let meta = null; try { meta = m ? JSON.parse(m) : null } catch (e) { meta = null }
        if (!meta || meta.st !== 'ok' || !img) { res.statusCode = 404; return res.end() }
        res.statusCode = 200; res.setHeader('Content-Type', 'image/jpeg'); res.setHeader('Cache-Control', 'public, max-age=86400, immutable');
        return res.end(Buffer.from(img, 'base64'));
      }
      return send(res, 400, { error: 'Permintaan tidak dikenal.' });
    }
    if (req.method !== 'POST') return send(res, 405, { error: 'Metode tidak didukung.' });

    let body = req.body;
    if (typeof body === 'string') { try { body = JSON.parse(body) } catch (e) { body = {} } }
    body = body || {};
    const a = String(body.a || '');
    const u = String(body.u || '').trim().replace(/^@/, '').toLowerCase().slice(0, 40);
    const host = req.headers['x-forwarded-host'] || req.headers.host || 'kotaseni.vercel.app';

    // ---- admin: verifikasi kode dari DM (dipanggil tugas pengecekan) ----
    if (a === 'verify') {
      if (!ADMIN || body.admin !== ADMIN) return send(res, 403, { error: 'Tidak diizinkan.' });
      const code = String(body.kode || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
      const dmFrom = String(body.dari || '').toLowerCase().replace(/^@/, '');
      const [rec] = await redis([['GET', 'kode:' + code]]);
      if (!rec) return send(res, 404, { error: 'Kode tidak ditemukan / kedaluwarsa.' });
      const [ku, kh] = rec.split('|');
      if (dmFrom && dmFrom !== ku) return send(res, 409, { error: 'Pengirim DM bukan pemilik username.', u: ku });
      await redis([['SET', 'ver:' + ku, '1'], ['SET', 'claim:' + ku, kh], ['DEL', 'kode:' + code], ['INCRBY', 'koin:' + ku, '50'], ['INCRBY', 'exp:' + ku, '50'], ['ZINCRBY', 'papan:exp', '50', ku]]);
      return send(res, 200, { ok: true, u: ku });
    }

    if (a === 'karyaAdmin') { // moderasi karya: hanya pemegang ADMIN_KEY
      if (!ADMIN || body.admin !== ADMIN) return send(res, 403, { error: 'Kunci admin salah.' });
      const op = String(body.op || 'list'), id = String(body.id || '').replace(/[^a-z0-9]/g, '').slice(0, 24);
      if (op === 'count') { const [n] = await redis([['LLEN', 'karya:pending']]); return send(res, 200, { pending: +n || 0 }) }
      if (op === 'list') {
        const [pid, oid] = await redis([['LRANGE', 'karya:pending', '0', '29'], ['LRANGE', 'karya:ok', '0', '39']]);
        const pend = await karyaMetas(pid);
        let imgs = [];
        if (pend.length) { const [v] = await redis([['MGET', ...pend.map(k => 'karyaimg:' + k.id)]]); imgs = v || [] }
        return send(res, 200, { pending: pend.map((k, i) => Object.assign({}, k, { img: imgs[i] ? 'data:image/jpeg;base64,' + imgs[i] : '' })), ok: await karyaMetas(oid) });
      }
      const [m] = await redis([['GET', 'karya:' + id]]);
      let meta = null; try { meta = m ? JSON.parse(m) : null } catch (e) { meta = null }
      if (!meta) return send(res, 404, { error: 'Karya tidak ditemukan.' });
      if (op === 'ok') {
        if (meta.st === 'ok') return send(res, 200, { ok: true });
        meta.st = 'ok'; meta.ok = Date.now();
        await redis([['SET', 'karya:' + id, JSON.stringify(meta)], ['LREM', 'karya:pending', '0', id], ['LPUSH', 'karya:ok', id], ['LTRIM', 'karya:ok', '0', '39'],
          ['INCRBY', 'koin:' + meta.u, '100'], ['INCRBY', 'exp:' + meta.u, '100'], ['ZINCRBY', 'papan:exp', '100', meta.u], ...lpCmd(meta.u, LP.karya)]);
        return send(res, 200, { ok: true });
      }
      if (op === 'tolak' || op === 'hapus') {
        await redis([['LREM', 'karya:pending', '0', id], ['LREM', 'karya:ok', '0', id], ['DEL', 'karya:' + id], ['DEL', 'karyaimg:' + id]]);
        return send(res, 200, { ok: true });
      }
      return send(res, 400, { error: 'Operasi tidak dikenal.' });
    }

    const key = String(body.k || '');
    if (!u || !/^[a-z0-9._]+$/.test(u)) return send(res, 400, { error: 'Username tidak valid.' });
    if (key.length < 16 || key.length > 80) return send(res, 400, { error: 'Sesi tidak valid, muat ulang halaman.' });
    const set = await warga(host);
    if (!set.has(u)) return send(res, 403, { error: 'Username ini belum jadi warga. Follow @viralindongid dulu, nanti namamu masuk kota paling lama 1 jam.' });
    const kh = hashKey(key);

    // klaim perangkat (sama dengan chat): perangkat pertama memegang username, KTW bisa memindahkan
    const [, claim, banned] = await redis([['SET', 'claim:' + u, kh, 'NX'], ['GET', 'claim:' + u], ['SISMEMBER', 'banned', u]]);
    if (banned) return send(res, 403, { error: 'Akun ini sedang dibatasi oleh Wali Kota.' });
    const mine = claim === kh;

    if (a === 'kode') { // minta kode KTW untuk dikirim lewat DM
      const [old] = await redis([['GET', 'kodeu:' + u + ':' + kh]]);
      if (old) return send(res, 200, { kode: old });
      const code = 'KTW' + crypto.randomBytes(3).toString('hex').toUpperCase().slice(0, 5);
      await redis([['SET', 'kode:' + code, u + '|' + kh, 'EX', '172800'], ['SET', 'kodeu:' + u + ':' + kh, code, 'EX', '172800']]);
      return send(res, 200, { kode: code });
    }
    if (!mine) return send(res, 403, { error: 'Username ini sudah dipakai di perangkat lain. Kalau ini akunmu, ambil KTW: kirim kode verifikasi lewat DM ke @viralindongid.', perluKTW: true });

    if (a === 'masuk' || a === 'profil') return send(res, 200, { ok: true, profil: await profil(u) });

    if (a === 'prof') { // pilih / ganti profesi: kategori + bidang
      const pk = String(body.pk || ''), ps = String(body.ps || '');
      if (!PROF[pk] || !PROF[pk].includes(ps)) return send(res, 400, { error: 'Pilih profesi dan bidangnya dulu.' });
      const [old, ch] = await redis([['HGET', 'prof', u], ['GET', 'profch:' + u]]);
      if (old === pk + ':' + ps) return send(res, 200, { ok: true, prof: old });
      if (old && ch && normProf(old)) return send(res, 429, { error: 'Profesi baru bisa diganti lagi besok ya.' });
      const cmds = [['HSET', 'prof', u, pk + ':' + ps]];
      if (old && normProf(old)) cmds.push(['SET', 'profch:' + u, '1', 'EX', '86400']);
      await redis(cmds);
      return send(res, 200, { ok: true, prof: pk + ':' + ps });
    }

    if (a === 'look') { // pilih tampilan avatar: warna kulit (0-4), model rambut (0-5), warna rambut (0-4)
      const k = +body.kl, h = +body.rb, c = +body.wr; // bukan body.k (itu kunci sesi)
      const ok = (n, max) => Number.isInteger(n) && n >= 0 && n <= max;
      if (!ok(k, 4) || !ok(h, 5) || !ok(c, 4)) return send(res, 400, { error: 'Pilihan tampilan tidak valid.' });
      const v = k + ':' + h + ':' + c;
      await redis([['HSET', 'look', u, v]]);
      return send(res, 200, { ok: true, look: v });
    }

    if (a === 'karya') { // kirim karya ke Layar Raksasa: masuk antrean, tampil setelah disetujui
      const jenis = KARYA_JENIS[body.jenis] ? body.jenis : null;
      const judul = String(body.judul || '').replace(/[<>]/g, '').trim().slice(0, 60);
      const link = cleanLink(body.link);
      const m = /^data:image\/jpeg;base64,([A-Za-z0-9+/=]+)$/.exec(String(body.img || ''));
      if (!jenis) return send(res, 400, { error: 'Pilih jenis karya.' });
      if (judul.length < 2) return send(res, 400, { error: 'Isi judul karyamu.' });
      if (link === null) return send(res, 400, { error: 'Link harus dari YouTube, Spotify, SoundCloud, Instagram, TikTok, Apple Music atau Google Drive.' });
      if ((jenis === 'lagu' || jenis === 'video') && !link) return send(res, 400, { error: 'Untuk lagu atau video, tambahkan link-nya.' });
      if (!m) return send(res, 400, { error: 'Tambahkan gambar karya (atau cover/thumbnail).' });
      if (m[1].length > 600000) return send(res, 413, { error: 'Gambar terlalu besar.' });
      if (!body.setuju) return send(res, 400, { error: 'Centang dulu pernyataan karya milikmu sendiri.' });
      const [rl, npend] = await redis([['SET', 'rlkarya:' + u, '1', 'NX', 'EX', '21600'], ['LLEN', 'karya:pending']]);
      if (!rl) return send(res, 429, { error: 'Satu karya tiap 6 jam ya. Coba lagi nanti.' });
      if (+npend >= 60) return send(res, 429, { error: 'Antrean karya lagi penuh. Coba lagi besok.' });
      const id = Date.now().toString(36) + crypto.randomBytes(3).toString('hex');
      const meta = { id, u, jenis, judul, link: link || '', t: Date.now(), st: 'pending' };
      await redis([['SET', 'karya:' + id, JSON.stringify(meta)], ['SET', 'karyaimg:' + id, m[1]], ['LPUSH', 'karya:pending', id]]);
      return send(res, 200, { ok: true, id });
    }

    if (a === 'pos') { // posisi karakter saat mode main
      const num = (v, lo, hi) => Math.max(lo, Math.min(hi, Math.round((+v || 0) * 100) / 100));
      const p = { x: num(body.x, -60, 60), z: num(body.z, -400, 46), yaw: num(body.yaw, -50, 50), emo: ['wave', 'dance', 'music'].includes(body.emo) ? body.emo : '' };
      const [ok] = await redis([['SET', 'rlp:' + u, '1', 'NX', 'PX', '1800']]);
      if (!ok) return send(res, 200, { ok: true, skip: true });
      await redis([['SET', 'pos:' + u, JSON.stringify(p), 'EX', '40'], ['ZADD', 'online', String(Date.now()), u]]);
      return send(res, 200, { ok: true });
    }
    if (a === 'rumah') { // simpan dekorasi rumah sendiri
      const d = body.deco || {};
      const ITEMS = PERABOT_GRATIS.concat(TOKO_E);
      const [oldv, inv] = await redis([['GET', 'rumah:' + u], ['SMEMBERS', 'inv:' + u]]);
      // barang toko boleh ditaruh kalau sudah dibeli, atau memang sudah ada di dekorasi lama (tidak dihilangkan), atau dekorasi bawaan (maks. 4 barang spesial di simpanan pertama)
      let lama = {}; try { for (const a of ((oldv ? JSON.parse(oldv) : {}).it || [])) lama[a[2]] = (lama[a[2]] || 0) + 1 } catch (e) { }
      const punya = new Set(inv || []); let bawaan = oldv ? 0 : 4;
      const it = (Array.isArray(d.it) ? d.it : []).slice(0, 40).filter(a => Array.isArray(a) && Number.isInteger(a[0]) && Number.isInteger(a[1]) && a[0] >= 0 && a[0] < 6 && a[1] >= 0 && a[1] < 6 && ITEMS.includes(a[2]))
        .filter(a => { const e = a[2]; if (PERABOT_GRATIS.includes(e) || punya.has(e)) return true; if (lama[e] > 0) { lama[e]--; return true } if (bawaan > 0) { bawaan--; return true } return false }).map(a => [a[0], a[1], a[2]]);
      const deco = { f: Math.max(0, Math.min(5, d.f | 0)), w: Math.max(0, Math.min(5, d.w | 0)), it };
      const [rl] = await redis([['SET', 'rlr:' + u, '1', 'NX', 'PX', '3000']]);
      if (!rl) return send(res, 429, { error: 'Tunggu sebentar sebelum simpan lagi.' });
      await redis([['SET', 'rumah:' + u, JSON.stringify(deco)]]);
      return send(res, 200, { ok: true, deco });
    }
    if (a === 'beli') { // Toko Perabot: beli 1 barang pakai Koin Nada (sekali beli, bisa ditaruh berkali-kali)
      const item = TOKO.find(t => t.e === String(body.e || ''));
      if (!item) return send(res, 400, { error: 'Barang ini nggak ada di toko.' });
      const [rl] = await redis([['SET', 'rlb:' + u, '1', 'NX', 'PX', '1500']]);
      if (!rl) return send(res, 429, { error: 'Tunggu sebentar ya.' });
      const [kv, ada] = await redis([['GET', 'koin:' + u], ['SISMEMBER', 'inv:' + u, item.e]]);
      if (+ada) return send(res, 409, { error: 'Kamu sudah punya ' + item.nm + '.' });
      if ((+kv || 0) < item.h) return send(res, 402, { error: 'Koin Nada kurang. Butuh ' + item.h + ' 🪙, punyamu ' + (+kv || 0) + '. Kerja atau kerjain misi dulu!' });
      const [sisa] = await redis([['DECRBY', 'koin:' + u, String(item.h)], ['SADD', 'inv:' + u, item.e]]);
      if (+sisa < 0) { await redis([['INCRBY', 'koin:' + u, String(item.h)], ['SREM', 'inv:' + u, item.e]]); return send(res, 402, { error: 'Koin Nada kurang.' }) }
      return send(res, 200, { ok: true, e: item.e, nm: item.nm, koin: +sisa, profil: await profil(u) });
    }
    if (a === 'semangat') { // semangati warga lemas: sekali sehari per warga yang disemangati, +10 mood
      const t = String(body.t || '').toLowerCase().replace(/[^a-z0-9._]/g, '').slice(0, 40);
      if (!t || t === u) return send(res, 400, { error: 'Pilih warga lain yang mau disemangati.' });
      const d = new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 10);
      const [ok] = await redis([['SET', 'smgu:' + d + ':' + u + ':' + t, '1', 'NX', 'EX', '172800']]);
      if (!ok) return send(res, 429, { error: 'Kamu sudah menyemangati @' + t + ' hari ini. Besok lagi ya!' });
      const [raw] = await redis([['GET', 'need:' + t]]); const n = needNow(raw); n.m = Math.min(100, n.m + 10);
      await redis([['SET', 'need:' + t, JSON.stringify(n)], ['SADD', 'needu', t], ['HINCRBY', 'smg:' + d, t, '1'], ['EXPIRE', 'smg:' + d, '172800'], ['INCRBY', 'koin:' + u, '3']]);
      lemasCache.at = 0;
      return send(res, 200, { ok: true, t, dapat: 3 });
    }
    if (a === 'vote') { // pilih gedung (boleh ganti pilihan selama voting buka)
      const W = voteWin(), now = Date.now(), id = String(body.id || '');
      if (!GEDUNG.some(g => g.id === id)) return send(res, 400, { error: 'Pilihan gedung tidak dikenal.' });
      if (now < W.buka) return send(res, 400, { error: 'Voting dibuka hari Rabu jam 00.00 WIB.' });
      if (now >= W.tutup) return send(res, 400, { error: 'Voting minggu ini sudah ditutup. Pemenangnya diumumkan & dibangun hari Minggu!' });
      const [rl, old] = await redis([['SET', 'rlv:' + u, '1', 'NX', 'PX', '2000'], ['HGET', 'vote:' + W.wk, u]]);
      if (!rl) return send(res, 429, { error: 'Pelan-pelan ya.' });
      const cmds = [['HSET', 'vote:' + W.wk, u, id], ['EXPIRE', 'vote:' + W.wk, '3024000']];
      if (!old) cmds.push(...lpCmd(u, LP.vote));
      await redis(cmds);
      return send(res, 200, { ok: true, pilihan: id, baru: !old });
    }
    if (a === 'fest') { // hadir di Festival Malam Minggu (sekali per festival)
      const F = festWin(), now = Date.now();
      if (now < F.mulai) return send(res, 400, { error: 'Festival belum mulai. Datang Sabtu jam 20.00 WIB ya!' });
      if (now >= F.akhir) return send(res, 400, { error: 'Festival minggu ini sudah selesai. Sampai jumpa Sabtu depan!' });
      const [ok] = await redis([['SET', 'festh:' + F.tgl + ':' + u, '1', 'NX', 'EX', '604800']]);
      if (!ok) { const [n] = await redis([['SCARD', 'fest:' + F.tgl]]); return send(res, 200, { ok: true, sudah: true, n: +n || 0 }) }
      await redis([['SADD', 'fest:' + F.tgl, u], ['EXPIRE', 'fest:' + F.tgl, '1209600'], ['INCRBY', 'koin:' + u, String(FEST_KOIN)], ['INCRBY', 'exp:' + u, String(FEST_KOIN)], ['ZINCRBY', 'papan:exp', String(FEST_KOIN), u], ...lpCmd(u, LP.fest)]);
      const [n] = await redis([['SCARD', 'fest:' + F.tgl]]);
      return send(res, 200, { ok: true, dapat: FEST_KOIN, n: +n || 0, profil: await profil(u) });
    }
    if (a === 'keluar') { await redis([['ZREM', 'online', u], ['DEL', 'pos:' + u]]); return send(res, 200, { ok: true }) }

    if (a === 'misi') {
      const id = String(body.id || '');
      const m = MISI[id];
      if (!m) return send(res, 400, { error: 'Misi tidak dikenal.' });
      const d = today();
      const [rl] = await redis([['SET', 'rla:' + u, '1', 'NX', 'PX', '1500']]);
      if (!rl) return send(res, 429, { error: 'Pelan-pelan ya.' });
      if (m.cek === 'chat') {
        const [c] = await redis([['GET', 'chatc:' + u + ':' + d]]);
        if (!(+c > 0)) return send(res, 400, { error: 'Kirim 1 pesan di Pesan Warga dulu.' });
      }
      const [added] = await redis([['SADD', 'misi:' + u + ':' + d, id], ['EXPIRE', 'misi:' + u + ':' + d, '172800']]);
      if (!added) return send(res, 200, { ok: true, sudah: true, profil: await profil(u) });
      let koin = m.koin, bonus = 0;
      if (id === 'absen') {
        const [last, st] = await redis([['GET', 'absen:' + u], ['GET', 'streak:' + u]]);
        const s = last === yesterday() ? (+st || 0) + 1 : 1;
        bonus = Math.min(s - 1, 7) * 2;
        await redis([['SET', 'absen:' + u, d], ['SET', 'streak:' + u, String(s)]]);
      }
      koin += bonus;
      await redis([['INCRBY', 'koin:' + u, String(koin)], ['INCRBY', 'exp:' + u, String(koin)], ['ZINCRBY', 'papan:exp', String(koin), u], ...lpCmd(u, id === 'absen' ? LP.absen : LP.misi)]);
      return send(res, 200, { ok: true, dapat: koin, bonus, profil: await profil(u) });
    }
    // ---- kebutuhan avatar (game): lapar, energi, kebersihan, mood, inspirasi ----
    if (a === 'status' || a === 'aksi' || a === 'kerja') {
      const [raw, koinS] = await redis([['GET', 'need:' + u], ['GET', 'koin:' + u]]);
      const n = needNow(raw); const now = Date.now(); let koin = +koinS || 0;
      if (a === 'status') { const c = [['SET', 'need:' + u, JSON.stringify(n)], ['SADD', 'needu', u]]; if (!n.zz) c.push(['ZREM', 'tidur', u]); await redis(c); return send(res, 200, { ok: true, need: needOut(n, koin) }) }
      if (a === 'aksi') {
        const j = String(body.j || ''); const A = AKSI[j];
        if (!A) return send(res, 400, { error: 'Aksi tidak dikenal.' });
        const [rl] = await redis([['SET', 'rln:' + u, '1', 'NX', 'PX', '1200']]);
        if (!rl) return send(res, 429, { error: 'Pelan-pelan ya.', need: needOut(n, koin) });
        if (j === 'tidur') {
          if (n.zz) return send(res, 200, { ok: true, need: needOut(n, koin) });
          if (n.e >= 95) return send(res, 400, { error: 'Belum ngantuk, energimu masih penuh.', need: needOut(n, koin) });
          n.zz = now; const wake = now + Math.ceil((100 - n.e) / SLEEP_RATE * 36e5);
          await redis([['SET', 'need:' + u, JSON.stringify(n)], ['ZADD', 'tidur', String(wake), u]]);
          return send(res, 200, { ok: true, need: needOut(n, koin) });
        }
        if (j === 'bangun') {
          n.zz = null; n.woke = now;
          await redis([['SET', 'need:' + u, JSON.stringify(n)], ['ZREM', 'tidur', u]]);
          return send(res, 200, { ok: true, need: needOut(n, koin) });
        }
        if (n.zz) return send(res, 400, { error: 'Avatarmu lagi tidur 😴 Bangun dulu.', need: needOut(n, koin) });
        if (j === 'jelajah') {
          const dk = String(body.d || ''); if (!DISTRIK.includes(dk)) return send(res, 400, { error: 'Distrik tidak dikenal.' });
          const ck = 'j_' + dk; if (n.cd[ck] && now < n.cd[ck]) return send(res, 200, { ok: true, sudah: true, need: needOut(n, koin) });
          const [pv] = await redis([['HGET', 'prof', u]]); const own = (normProf(pv) || '').split(':')[0] === dk;
          const add = own ? 8 : 25; n.i = Math.min(100, n.i + add); n.m = Math.min(100, n.m + 4); n.cd[ck] = now + 30 * 60000;
          await redis([['SET', 'need:' + u, JSON.stringify(n)], ['SADD', 'needu', u]]);
          return send(res, 200, { ok: true, add, own, need: needOut(n, koin) });
        }
        if (A.cd && n.cd[j] && now < n.cd[j]) return send(res, 429, { error: 'Bisa lagi ' + Math.ceil((n.cd[j] - now) / 60000) + ' menit lagi.', need: needOut(n, koin) });
        if (A.koin && koin < A.koin) return send(res, 400, { error: 'Koin Nada kurang. Kerja dulu di Studio (mini game).', need: needOut(n, koin) });
        for (const k of ['l', 'e', 'b', 'm', 'i']) if (A[k]) n[k] = Math.min(100, n[k] + A[k]);
        if (A.cd) n.cd[j] = now + A.cd * 60000;
        const cmds = [['SET', 'need:' + u, JSON.stringify(n)]]; if (A.koin) cmds.push(['DECRBY', 'koin:' + u, String(A.koin)]);
        const out = await redis(cmds); if (A.koin) koin = +out[1];
        return send(res, 200, { ok: true, need: needOut(n, koin) });
      }
      // kerja: dipanggil setelah mini game selesai; gaji sesuai akurasi, jabatan & inspirasi
      const acc = Math.max(0, Math.min(1, +body.acc || 0));
      if (n.zz) return send(res, 400, { error: 'Avatarmu lagi tidur 😴 Bangun dulu baru kerja.', need: needOut(n, koin) });
      const job = JOB[String(body.job || 'seni')] ? String(body.job || 'seni') : 'seni'; const seni = !!JOB[job].seni;
      if (isLemas(n)) return send(res, 400, { error: 'Avatarmu lemas 😩 Makan di Seni Mart atau tidur dulu di rumah baru bisa kerja.', need: needOut(n, koin) });
      if (seni && n.i < 5) return send(res, 400, { error: 'Inspirasimu habis ✨ Jalan-jalan ke distrik lain dulu, atau ambil kerja non-seni di pusat kota.', need: needOut(n, koin) });
      if (n.e < 20) return send(res, 400, { error: 'Energi kurang. Tidur dulu di rumah.', need: needOut(n, koin) });
      const [rl] = await redis([['SET', 'rlk:' + u, '1', 'NX', 'PX', '25000']]);
      if (!rl) return send(res, 429, { error: 'Istirahat sebentar sebelum kerja lagi.', need: needOut(n, koin) });
      const lv = Math.min(5, Math.floor((n.kc || 0) / 10));
      const moodF = n.m <= 0 ? 0.6 : 1; // mood habis = hasil kerja berkurang
      const gaji = seni ? Math.min(90, Math.round((20 + 40 * acc) * (1 + 0.1 * lv) * (n.i >= 70 ? 1.2 : 1) * moodF))
        : Math.min(45, Math.round((10 + 26 * acc) * (1 + 0.05 * lv) * moodF));
      n.e = Math.max(0, n.e - (seni ? 20 : 15)); n.l = Math.max(0, n.l - 10); n.b = Math.max(0, n.b - (job === 'bersih' ? 8 : 5)); n.m = Math.min(100, n.m + 5); if (seni) n.i = Math.max(0, n.i - 3); n.kc = (n.kc || 0) + 1;
      const out = await redis([['SET', 'need:' + u, JSON.stringify(n)], ['SADD', 'needu', u], ['INCRBY', 'koin:' + u, String(gaji)], ['INCRBY', 'exp:' + u, String(gaji)], ['ZINCRBY', 'papan:exp', String(gaji), u]]);
      const naik = Math.min(5, Math.floor(n.kc / 10)) > lv;
      return send(res, 200, { ok: true, gaji, naik, job, bintang: acc >= .85 ? 3 : acc >= .6 ? 2 : 1, need: needOut(n, +out[2]) });
    }
    return send(res, 400, { error: 'Aksi tidak dikenal.' });
  } catch (e) {
    console.error('akun', e);
    return send(res, 500, { error: 'Server kota lagi sibuk, coba lagi sebentar.', d: String((e && e.message) || e).slice(0, 120) });
  }
};
