// Block statistics of K(c) = calS(c)/c - (log c)/4, where calS(c) = -S(c).
// S(c) = (T1(c) + T2(c))/2 + delta(c), with T1 from the divisor formula (Thm 4.1)
// and T2 from the Dedekind-sum formula (Thm 5.3), evaluated in floating point.
// Run with:  node scripts/block_stats.js
//   or (macOS, no node):  osascript -l JavaScript scripts/block_stats.js   (after concatenating engine.js, see README)
const G = 0.5772156649015329, L2 = Math.LN2, out = [];
const K = c => -Sfast(c) / c - Math.log(c) / 4;
for (const [a, b] of [[1000, 2000], [4000, 6000], [10000, 11000], [19000, 20000]]) {
  const v = []; let mn = 1e9, mx = -1e9, mnc = 0, mxc = 0;
  for (let c = a; c <= b; c++) { const k = K(c); v.push(k); if (k < mn) { mn = k; mnc = c } if (k > mx) { mx = k; mxc = c } }
  const m = v.reduce((x, y) => x + y, 0) / v.length;
  const sd = Math.sqrt(v.reduce((x, y) => x + (y - m) ** 2, 0) / v.length);
  out.push(`${a}-${b}: mean ${m.toFixed(4)}  sd ${sd.toFixed(4)}  min ${mn.toFixed(3)} @ ${mnc}  max ${mx.toFixed(3)} @ ${mxc}  mean (1/c)sum_d E(c,d) = ${((G - L2) / 4 - m).toFixed(4)}`);
}
out.push('powers of two: ' + [1024, 2048, 4096, 8192, 16384].map(c => c + ': ' + K(c).toFixed(4)).join('  '));
if (typeof console !== 'undefined') console.log(out.join('\n'));
out.join('\n');
