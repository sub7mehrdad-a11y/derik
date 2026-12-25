/* دریک: فرمول امتیاز (باید با scoreParts در index.html یکی بماند؛ test.js این را بررسی می‌کند) */
'use strict';
const cl01 = x => Math.max(0, Math.min(1, x || 0));
function scoreParts(m) {
  const enough = cl01(m.sells / 20);
  return {
    w: 250 * cl01(Math.log10(Math.max(1000, m.w) / 1000) / 4), mg: 150 * cl01(m.mg) * enough, win: 150 * cl01(m.win) * enough,
    pd: 100 * cl01(Math.log10(1 + Math.max(0, m.pd)) / 3.5), days: 100 * cl01(Math.log10(1 + m.days / 30) / Math.log10(1 + 3650 / 30)),
    ms: 100 * Math.sqrt(cl01(m.ms / 50)), net: 100 * cl01(m.net / 9), rep: 50 * cl01(m.rep / 6),
  };
}
const scoreOf = m => Math.round(Object.values(scoreParts(m)).reduce((a, b) => a + b, 0));
module.exports = { scoreParts, scoreOf };
