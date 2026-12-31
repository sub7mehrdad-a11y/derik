/* دریک: آمار ناشناس بازی. برای هر دستگاه یک رکورد با شناسه‌ی تصادفی نگه می‌داریم؛ نام، IP و شناسه‌ی رده‌بندی این‌جا ذخیره نمی‌شود.
   بازی هر بار «مقدار کل تا این لحظه» را می‌فرستد، پس پیام تکراری یا گم‌شده آمار را خراب نمی‌کند. */
'use strict';
const fs = require('fs'), path = require('path');
const LIM = { home: 1, tu: 8, days: 200000, w: 1e9, net: 9, rk: 20, ms: 20000, buy: 1e6, sell: 1e6, far: 1e6, min: 1e6 };
const KEEP = 400, DAYMS = 864e5, TEH = 12600e3, dayNo = t => Math.floor((t + TEH) / DAYMS);      // روز به وقت تهران؛ ۴۰۰ روز بعد از آخرین بازی پاک می‌شود
const TUTN = ['', 'خوش‌آمد', 'نقشه‌ی شهر', 'خرید در بازار', 'رفتن به کاروان', 'بارگیری کاروان', 'انتخاب مقصد', 'سفر کاروان', 'پایان'];

class Stats {
  constructor(dir, now, cap) {
    this.now = now; this.cap = cap || 50000; this.P = new Map(); this.file = dir && path.join(dir, 'stats.json'); this.timer = null; this.dirty = false;
    if (this.file && fs.existsSync(this.file)) try { JSON.parse(fs.readFileSync(this.file, 'utf8')).players.forEach(p => this.P.set(p.id, p)); }
      catch (e) { console.error('stats unreadable, kept aside:', e.message); try { fs.renameSync(this.file, this.file + '.bad-' + now()); } catch (x) { } }     // خرابی آمار نباید رده‌بندی را بخواباند
  }
  flush() {
    clearTimeout(this.timer); this.timer = null; if (!this.file || !this.dirty) return;
    const old = dayNo(this.now()) - KEEP; for (const [k, p] of this.P) if (p.d[p.d.length - 1] < old) this.P.delete(k);
    fs.writeFileSync(this.file + '.tmp', JSON.stringify({ players: [...this.P.values()] })); fs.renameSync(this.file + '.tmp', this.file); this.dirty = false;
  }
  touch() { this.dirty = true; if (!this.timer) { this.timer = setTimeout(() => { try { this.flush(); } catch (e) { console.error('stats save failed:', e.message); this.touch(); } }, 15000); this.timer.unref(); } }
  /* نتیجه: true یا کد خطا */
  put(b) {
    if (!/^[0-9a-f]{16}$/.test(b.id)) return 'bad_id';
    const m = {}; for (const k in LIM) { const v = b[k]; if (typeof v !== 'number' || !Number.isFinite(v)) return 'bad_metrics'; m[k] = Math.round(Math.max(0, Math.min(LIM[k], v))); }
    let p = this.P.get(b.id); if (!p) { if (this.P.size >= this.cap) return 'full'; p = { id: b.id, ex: b.ex ? 1 : 0, d: [], m: {} }; this.P.set(b.id, p); }
    p.p = b.p === 'app' ? 'app' : 'web'; p.l = b.l === 'en' ? 'en' : 'fa'; p.v = Math.max(0, Math.min(9999, Math.round(+b.v || 0)));
    if (b.td === 1 || (b.td === 2 && p.td !== 1)) p.td = b.td;
    for (const k in m) p.m[k] = Math.max(p.m[k] || 0, m[k]);      // بیشترین مقدار؛ بازی از نو، پیشرفت قبلی را پاک نمی‌کند
    const t = dayNo(this.now()); if (p.d[p.d.length - 1] !== t) { p.d.push(t); if (p.d.length > KEEP) p.d.splice(1, 1); }
    this.touch(); return true;
  }
  forget(id) { if (this.P.delete(id)) this.touch(); }
  summary(pf) {
    const T = dayNo(this.now()), A = [...this.P.values()].filter(p => !pf || p.p === pf), N = A.filter(p => !p.ex), first = p => p.d[0], last = p => p.d[p.d.length - 1];
    const cnt = (L, f) => L.reduce((n, p) => n + (f(p) ? 1 : 0), 0), within = n => cnt(A, p => last(p) > T - n);
    const med = L => { if (!L.length) return 0; const s = [...L].sort((a, b) => a - b), h = s.length >> 1; return s.length % 2 ? s[h] : (s[h - 1] + s[h]) / 2; };
    const active = new Map(), fresh = new Map(); A.forEach(p => { p.d.forEach(d => active.set(d, (active.get(d) || 0) + 1)); if (!p.ex) fresh.set(first(p), (fresh.get(first(p)) || 0) + 1); });
    const daily = []; for (let d = T - 29; d <= T; d++) daily.push({ d: new Date(d * DAYMS).toISOString().slice(0, 10), a: active.get(d) || 0, n: fresh.get(d) || 0 });
    const c1 = N.filter(p => first(p) <= T - 2), c7 = N.filter(p => first(p) <= T - 8);           // فقط کسانی که مهلت برگشتشان کامل گذشته
    const FUN = [['بازی را باز کرده‌اند', () => 1], ['شهر خانگی را انتخاب کرده‌اند', p => p.m.home], ['اولین خرید', p => p.m.buy >= 1], ['اولین فروش', p => p.m.sell >= 1], ['اولین فروش در شهری دیگر', p => p.m.far >= 1], ['۱۰ فروش', p => p.m.sell >= 10], ['۳۰ روز بازی', p => p.m.days >= 30], ['اولین ماموریت', p => p.m.ms >= 1], ['دومین ملک', p => p.m.net >= 2], ['۱۰۰ روز بازی', p => p.m.days >= 100], ['یک سال بازی', p => p.m.days >= 365]];
    const stop = p => !p.m.home ? 'قبل از انتخاب شهر' : !p.td ? 'آموزش: ' + (TUTN[p.m.tu] || TUTN[1]) : p.m.days < 30 ? 'بعد از آموزش، زیر ۳۰ روز' : p.m.days < 100 ? '۳۰ تا ۱۰۰ روز' : p.m.days < 365 ? '۱۰۰ تا ۳۶۵ روز' : 'بیش از یک سال';
    const ORD = ['قبل از انتخاب شهر', ...TUTN.slice(1).map(x => 'آموزش: ' + x), 'بعد از آموزش، زیر ۳۰ روز', '۳۰ تا ۱۰۰ روز', '۱۰۰ تا ۳۶۵ روز', 'بیش از یک سال'];
    const gone = N.filter(p => last(p) <= T - 3), H = A.filter(p => p.m.home), split = f => { const o = {}; A.forEach(p => { const k = f(p); o[k] = (o[k] || 0) + 1; }); return Object.entries(o).sort((a, b) => b[1] - a[1]); };
    return {
      total: A.length, fresh: N.length, today: within(1), week: within(7), month: within(30), newToday: fresh.get(T) || 0, daily,
      r1: { of: c1.length, n: cnt(c1, p => p.d.includes(first(p) + 1)) }, r7: { of: c7.length, n: cnt(c7, p => last(p) >= first(p) + 7) },
      tut: { done: cnt(N, p => p.td === 1), skip: cnt(N, p => p.td === 2), of: cnt(N, p => p.m.home) },
      funnel: FUN.map(([t, f]) => [t, cnt(N, f)]), gone: gone.length, stops: ORD.map(t => [t, cnt(gone, p => stop(p) === t)]).filter(x => x[1]),
      med: { days: med(H.map(p => p.m.days)), w: med(H.map(p => p.m.w)), net: med(H.map(p => p.m.net)), ms: med(H.map(p => p.m.ms)), sell: med(H.map(p => p.m.sell)), min: med(H.map(p => p.m.min)) },
      split: { p: split(p => p.p === 'app' ? 'اپ اندروید' : 'وب'), l: split(p => p.l === 'en' ? 'انگلیسی' : 'فارسی'), v: split(p => String(p.v)) },
    };
  }
}
module.exports = { Stats };
