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
  s.closeAllConnections(); s.close(); fs.rmSync(dir, { recursive: true }); console.log('ok');
})().catch(e => { console.error(e); process.exit(1); });
