/* دریک: سرور رده‌بندی همه‌ی بازیکن‌ها. بدون وابستگی؛ داده در DERIK_DATA با ذخیره‌ی اتمی JSON.
   روی Liara داخل برنامه‌ی سایت بزرگمهر (مخزن bozorgmehr-site) کنار nginx اجرا می‌شود: daric.bozorgmehr-game.ir/api
   اجرا: node server.js (PORT پیش‌فرض ۸۰). امتیاز را خود سرور از شاخص‌ها حساب می‌کند، ولی شاخص‌ها از گوشی می‌آیند؛
   پس بازه‌ها بررسی می‌شوند اما جلوی تقلب حرفه‌ای را نمی‌گیرد. */
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto');
const { scoreOf } = require('./score.js'), { Stats } = require('./stats.js');
const AVS = new Set(['agent', 'scribe', 'council', 'satrap', 'darius', 'priest-fire', 'priest-babel', 'priest-sur', 'priest-sardis', 'm1', 'm2', 'm3', 'm4', 'm5', 'm6', 'w1', 'w2', 'w3', 'w4', 'w5', 'w6']);
const LIM = { w: [-1e7, 1e9], mg: [-1, 20], win: [0, 1], pd: [-1e6, 1e6], days: [0, 200000], ms: [0, 20000], net: [0, 9], rep: [0, 6], sells: [0, 1e6] };
const SORTS = new Set(['score', 'w', 'mg', 'pd', 'days', 'ms']);
const sha = s => crypto.createHash('sha256').update(s).digest('hex');
const cleanName = s => String(s == null ? '' : s).replace(/[\u0000-\u001f<>&"'`\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, '').replace(/\s+/g, ' ').trim().slice(0, 20);
class Bad extends Error { constructor(code, http) { super(code); this.http = http || 400; } }

function createServer(opts = {}) {
  const dir = opts.dir === undefined ? (process.env.DERIK_DATA || path.join(__dirname, 'data')) : opts.dir, now = opts.now || Date.now, max = opts.max || 120, cap = opts.cap || 100000;
  const file = dir && path.join(dir, 'players.json'), P = new Map(), hits = new Map();
  if (dir) { fs.mkdirSync(dir, { recursive: true }); if (fs.existsSync(file)) JSON.parse(fs.readFileSync(file, 'utf8')).players.forEach(p => P.set(p.id, p)); }
  /* صفحه‌ی آمار: /api/stats با کلید مدیریت (متغیر محیطی؛ بدون آن بسته است) */
  const stats = new Stats(dir, now, opts.statCap), page = fs.readFileSync(path.join(__dirname, 'stats.html')), adminKey = opts.adminKey !== undefined ? opts.adminKey : (process.env.DERIK_ADMIN_KEY || process.env.VAZHO_ADMIN_KEY || '');
  const isAdmin = req => !!adminKey && crypto.timingSafeEqual(Buffer.from(sha(String(req.headers['x-admin-key'] || ''))), Buffer.from(sha(adminKey)));
  let timer = null, dirty = false;
  const flush = () => { timer = null; if (!dir || !dirty) return; const tmp = file + '.tmp'; fs.writeFileSync(tmp, JSON.stringify({ players: [...P.values()] })); fs.renameSync(tmp, file); dirty = false; };
  const touch = () => { dirty = true; cache.clear(); if (!timer) { timer = setTimeout(() => { try { flush(); } catch (e) { console.error('save failed:', e.message); touch(); } }, 2000); timer.unref(); } };
  const val = (p, by) => by === 'score' ? p.s : p.m[by];
  const cache = new Map();
  /* سودآوری و سود روزانه تا ۲۰ فروش در رده‌بندی همان شاخص نمی‌آید، تا یک معامله‌ی خوش‌شانس اول نشود */
  const ranked = by => { let c = cache.get(by); if (!c) { const L = [...P.values()].filter(p => (by !== 'mg' && by !== 'pd') || p.m.sells >= 20).sort((a, b) => val(b, by) - val(a, by) || b.s - a.s || b.m.w - a.m.w || a.t0 - b.t0); c = { L, at: new Map(L.map((p, i) => [p.id, i + 1])) }; cache.set(by, c); } return c; };
  const auth = b => { if (!/^[0-9a-f]{16}$/.test(b.id) || !/^[0-9a-f]{32}$/.test(b.key)) throw new Bad('bad_id'); const p = P.get(b.id); if (p && p.k !== sha(b.key)) throw new Bad('forbidden', 403); return p; };

  const api = {
    'POST /api/score'(b) {
      const old = auth(b), n = cleanName(b.name); if (n.length < 2) throw new Bad('bad_name');
      if (!b.m || typeof b.m !== 'object') throw new Bad('bad_metrics');
      const m = {}; for (const k in LIM) { const v = b.m[k]; if (typeof v !== 'number' || !Number.isFinite(v)) throw new Bad('bad_metrics'); m[k] = Math.max(LIM[k][0], Math.min(LIM[k][1], v)); }
      const gid = String(b.gid || '').slice(0, 16), s = scoreOf(m), p = old || (P.size >= cap ? (() => { throw new Bad('full', 503); })() : 0) || { id: b.id, k: sha(b.key), t0: now(), s: -1 };
      p.n = n; p.a = AVS.has(b.av) ? b.av : 'agent'; p.t = now();
      if (p.s < 0 || p.g === gid || s > p.s) { p.g = gid; p.s = s; p.m = m; }     // بازی تازه تا بهتر نشود جای بهترین بازی قبلی را نمی‌گیرد
      P.set(p.id, p); touch(); return { rank: ranked('score').at.get(p.id), score: p.s, total: P.size };
    },
    'GET /api/top'(_, q) {
      const by = SORTS.has(q.get('by')) ? q.get('by') : 'score', id = q.get('id'), { L, at } = ranked(by), row = (p, i) => ({ rank: i, name: p.n, av: p.a, v: val(p, by), ...(p.id === id ? { me: 1 } : {}) });
      const rows = L.slice(0, 50).map((p, i) => row(p, i + 1)), r = at.get(id); if (r > 50) rows.push(row(P.get(id), r));
      return { rows, me: P.has(id) ? { rank: r || 0, score: P.get(id).s } : null, total: L.length };
    },
    'POST /api/leave'(b) { if (auth(b)) { P.delete(b.id); touch(); } return { ok: 1 }; },
    'POST /api/ev'(b) { const e = stats.put(b); if (e !== true) throw new Bad(e, e === 'full' ? 503 : 400); return { ok: 1 }; },
    'POST /api/ev/forget'(b) { stats.forget(String(b.id)); return { ok: 1 }; },
    'GET /api/stats.json'(_, q, req) { if (!isAdmin(req)) throw new Bad('forbidden', 403); const p = q.get('p'); return stats.summary(p === 'app' || p === 'web' ? p : ''); },
    'GET /healthz'() { return { ok: 1, players: P.size }; },
  };
  const limited = req => {
    const ip = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress).split(',').pop().trim(), t = now(); if (hits.size > 5000) hits.clear();
    const h = hits.get(ip); if (!h || t - h.t > 60e3) { hits.set(ip, { t, n: 1 }); return false; } return ++h.n > max;
  };
  const srv = http.createServer((req, res) => {
    const out = (c, o) => { res.writeHead(c, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400' }); res.end(o ? JSON.stringify(o) : ''); };
    if (req.method === 'OPTIONS') return out(204);
    const u = new URL(req.url, 'http://x'), isPage = req.method === 'GET' && u.pathname === '/api/stats', fn = api[req.method + ' ' + u.pathname]; if (!fn && !isPage) return out(404, { error: 'not_found' });
    if (u.pathname !== '/healthz' && limited(req)) return out(429, { error: 'slow_down' });
    if (isPage) { res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Frame-Options': 'DENY', 'Referrer-Policy': 'no-referrer' }); return res.end(page); }
    let body = '', over = false; req.on('data', d => { body += d; if (body.length > 4000 && !over) { over = true; out(413, { error: 'too_big' }); req.destroy(); } });
    req.on('end', () => { if (over) return; try { let b = {}; if (req.method === 'POST') { try { b = JSON.parse(body); } catch (e) { throw new Bad('bad_json'); } if (!b || typeof b !== 'object') throw new Bad('bad_json'); } out(200, fn(b, u.searchParams, req)); } catch (e) { if (!(e instanceof Bad)) console.error(e); out(e.http || 500, { error: e instanceof Bad ? e.message : 'server' }); } });
  });
  srv.flush = () => { flush(); stats.flush(); }; return srv;
}
module.exports = { createServer };
if (require.main === module) {
  const s = createServer(), port = Number(process.env.PORT) || 80; s.listen(port, () => console.log('derik ranking on ' + port));
  for (const g of ['SIGTERM', 'SIGINT']) process.on(g, () => { s.flush(); process.exit(0); });
}
