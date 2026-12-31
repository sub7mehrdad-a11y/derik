'use strict';
const assert = require('assert'), fs = require('fs'), os = require('os'), path = require('path');
const { createServer } = require('./server.js'), { scoreOf } = require('./score.js');
/* فرمول بازی و سرور یکی باشد */
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const src = html.match(/const cl01=[\s\S]*?const scoreOf=[^\n]*\n/)[0], game = new Function(src + 'return scoreOf')();
const rnd = () => ({ w: Math.random() * 1e6, mg: Math.random() * 2 - .5, win: Math.random(), pd: Math.random() * 900 - 50, days: Math.random() * 5000, ms: Math.random() * 70 | 0, net: Math.random() * 10 | 0, rep: Math.random() * 7 | 0, sells: Math.random() * 60 | 0 });
for (let i = 0; i < 2000; i++) { const m = rnd(); assert.strictEqual(game(m), scoreOf(m)); }
(async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'derik-')); let s = createServer({ dir, max: 1000 }); await new Promise(r => s.listen(0, r)); let base = 'http://127.0.0.1:' + s.address().port;
  const post = async (p, b) => { const r = await fetch(base + p, { method: 'POST', body: typeof b === 'string' ? b : JSON.stringify(b) }); return [r.status, await r.json()]; }, get = async p => (await fetch(base + p)).json();
  const id = n => String(n).padStart(16, '0'), key = n => String(n).padStart(32, 'a'), M = (w, o) => ({ w, mg: .5, win: .8, pd: 100, days: 200, ms: 5, net: 3, rep: 3, sells: 40, ...o });
  for (let i = 1; i <= 60; i++) assert.strictEqual((await post('/api/score', { id: id(i), key: key(i), name: 'بازرگان ' + i, av: 'agent', gid: 'a', m: M(i * 5000) }))[0], 200);
  let t = await get('/api/top?id=' + id(1)); assert.strictEqual(t.rows.length, 51); assert.deepStrictEqual([t.rows[0].name, t.rows[50].rank, t.rows[50].me, t.me.rank, t.total], ['بازرگان 60', 60, 1, 60, 60]);
  assert.ok(!JSON.stringify(t).includes(id(60)), 'id must stay private');
  assert.strictEqual((await post('/api/score', { id: id(1), key: key(2), name: 'xx', gid: 'a', m: M(1) }))[0], 403);
  assert.strictEqual((await post('/api/score', { id: id(1), key: key(1), name: '<', gid: 'a', m: M(1) }))[0], 400);
  assert.strictEqual((await post('/api/score', { id: id(1), key: key(1), name: 'ab', gid: 'a', m: { ...M(1), w: 'x' } }))[0], 400);
  assert.strictEqual((await post('/api/score', '{bad'))[0], 400);
  const b0 = (await post('/api/score', { id: id(5), key: key(5), name: 'ab', gid: 'a', m: M(9e5) }))[1].score;
  assert.strictEqual((await post('/api/score', { id: id(5), key: key(5), name: 'ab', gid: 'new', m: M(1000) }))[1].score, b0, 'new game keeps best');
  assert.ok((await post('/api/score', { id: id(5), key: key(5), name: 'ab', gid: 'a', m: M(1000) }))[1].score < b0, 'same game updates');
  await post('/api/score', { id: id(99), key: key(99), name: 'lucky', gid: 'a', m: M(1000, { mg: 9, sells: 1 }) }); assert.ok(!(await get('/api/top?by=mg')).rows.some(r => r.name === 'lucky'));
  await post('/api/leave', { id: id(60), key: key(60) }); assert.strictEqual((await get('/healthz')).players, 60);
  s.flush(); s.close(); s = createServer({ dir, max: 3 }); await new Promise(r => s.listen(0, r)); base = 'http://127.0.0.1:' + s.address().port;
  assert.strictEqual((await get('/healthz')).players, 60, 'survives restart'); let c; for (let i = 0; i < 5; i++) c = (await fetch(base + '/api/top')).status; assert.strictEqual(c, 429);
  s.closeAllConnections(); s.close();
  /* آمار ناشناس */
  let clock = Date.UTC(2026, 11, 1, 8); const mk = async o => { s = createServer({ dir, max: 1e6, now: () => clock, adminKey: 'secret', ...o }); await new Promise(r => s.listen(0, r)); base = 'http://127.0.0.1:' + s.address().port; };
  const E = (i, o) => ({ id: id(i), ex: 0, p: 'web', l: 'fa', v: 35, home: 1, tu: 8, td: 1, days: 40, w: 2000, net: 1, rk: 0, ms: 0, buy: 3, sell: 2, far: 1, min: 10, ...o }), adm = async (p, k) => { const r = await fetch(base + '/api/stats.json' + (p || ''), { headers: { 'x-admin-key': k === undefined ? 'secret' : k } }); return [r.status, await r.json()]; };
  await mk({}); for (let i = 1; i <= 4; i++) assert.strictEqual((await post('/api/ev', E(i, i === 4 ? { home: 0, tu: 0, td: 0, days: 0, buy: 0, sell: 0, far: 0, p: 'app' } : i === 3 ? { td: 0, tu: 3 } : {})))[0], 200);
  await post('/api/ev', E(5, { ex: 1, days: 900 })); await post('/api/ev', E(1)); await post('/api/ev', E(1, { days: 1 }));
  assert.strictEqual((await post('/api/ev', E('x')))[0], 400); assert.strictEqual((await post('/api/ev', E(7, { w: null })))[0], 400);
  let a = (await adm())[1]; assert.deepStrictEqual([a.total, a.fresh, a.today, a.newToday, a.r1.of, a.funnel[0][1], a.funnel[1][1]], [5, 4, 5, 4, 0, 4, 3]); assert.strictEqual(a.funnel.find(x => x[0] === '۳۰ روز بازی')[1], 3, 'max kept');
  clock += 864e5; await post('/api/ev', E(1)); clock += 7 * 864e5; await post('/api/ev', E(2)); a = (await adm())[1];
  assert.deepStrictEqual([a.r1, a.r7, a.today, a.week, a.gone], [{ of: 4, n: 1 }, { of: 4, n: 1 }, 1, 1, 3]); assert.deepStrictEqual(a.stops, [['قبل از انتخاب شهر', 1], ['آموزش: خرید در بازار', 1], ['۳۰ تا ۱۰۰ روز', 1]]);
  assert.strictEqual((await adm('?p=app'))[1].total, 1); assert.strictEqual((await adm('', 'bad'))[0], 403); assert.strictEqual((await adm('', ''))[0], 403); assert.ok(!JSON.stringify(a).includes(id(1)), 'no ids in summary');
  assert.strictEqual((await fetch(base + '/api/stats')).status, 200); assert.strictEqual((await fetch(base + '/api/stats', { method: 'POST' })).status, 404); await post('/api/ev/forget', { id: id(3) }); s.flush(); s.closeAllConnections(); s.close();
  await mk({ adminKey: '' }); assert.strictEqual((await adm('', ''))[0], 403, 'closed without key'); s.closeAllConnections(); s.close();
  await mk({ statCap: 4 }); assert.strictEqual((await adm())[1].total, 4, 'stats survive restart, forget works'); assert.strictEqual((await post('/api/ev', E(9)))[0], 503); clock += 401 * 864e5; await post('/api/ev', E(1)); s.flush(); assert.strictEqual((await adm())[1].total, 1, 'old removed'); s.closeAllConnections(); s.close();
  fs.writeFileSync(path.join(dir, 'stats.json'), '{bad'); await mk({}); assert.strictEqual((await get('/healthz')).players, 60, 'broken stats do not stop ranking');
  assert.strictEqual(html.match(/STV=(\d+)/)[1], fs.readFileSync(path.join(__dirname, '..', 'sw.js'), 'utf8').match(/derik-v(\d+)/)[1], 'STV = sw version');
  s.closeAllConnections(); s.close(); fs.rmSync(dir, { recursive: true }); console.log('ok');
})().catch(e => { console.error(e); process.exit(1); });
