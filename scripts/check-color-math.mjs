#!/usr/bin/env node
// Self-checks for src/utils/colorMath.mjs. Run: npm run check:color
// Reference values: WCAG ratios from the formula in WCAG 2.1; APCA values from
// the APCA-W3 0.0.98G-4g reference implementation (black on white 106.04,
// white on black -107.88).

import {
  parseColor, toHex, toOklch, toOklchString, toRgbString, wcagRatio, wcagResults, formatRatio, apcaLc, apcaGuide,
} from '../src/utils/colorMath.mjs';

let failed = 0;
const near = (a, b, tol) => Math.abs(a - b) <= tol;
function check(name, ok, detail = '') {
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? `  (${detail})` : ''}`);
  if (!ok) failed++;
}
const c = (s) => {
  const p = parseColor(s);
  if (!p.ok) throw new Error(`${s}: ${p.error}`);
  return p.color;
};

const black = c('#000'), white = c('#fff');

// Parsing
check('hex 3 digits', toHex(c('#f80')) === '#FF8800');
check('hex without #', toHex(c('ff7a3d')) === '#FF7A3D');
check('rgb commas', toHex(c('rgb(255, 122, 61)')) === '#FF7A3D');
check('rgb spaces + alpha ignored', toHex(c('rgb(255 122 61 / 50%)')) === '#FF7A3D');
check('bare triple', toHex(c('255 122 61')) === '#FF7A3D');
check('rgb percentages', toHex(c('rgb(100%, 0%, 0%)')) === '#FF0000');
check('oklch white', toHex(c('oklch(1 0 0)')) === '#FFFFFF');
check('oklch black', toHex(c('oklch(0 0 0)')) === '#000000');
check('oklch(62.8% 0.2577 29.23) is sRGB red', toHex(c('oklch(62.8% 0.2577 29.23)')) === '#FF0000', toHex(c('oklch(62.8% 0.2577 29.23)')));
check('oklch out of gamut flagged', parseColor('oklch(0.7 0.4 150)').clipped === true);
check('oklch in gamut not flagged', parseColor('oklch(0.7 0.1 150)').clipped === false);
check('garbage rejected', !parseColor('banana').ok && !parseColor('').ok && !parseColor('rgb(1,2)').ok && !parseColor('#12').ok);

// Formatting round trips
const red = toOklch(c('#FF0000'));
check('red in OKLCH ~ L0.628 C0.258 H29.2', near(red.L, 0.628, 0.001) && near(red.C, 0.2577, 0.001) && near(red.H, 29.23, 0.1), toOklchString(c('#FF0000')));
check('rgb string', toRgbString(c('#FF7A3D')) === 'rgb(255, 122, 61)');
let worst = 0;
for (const hex of ['#FF7A3D', '#2D7FF9', '#3CB371', '#9F95AF', '#F2542D', '#123456', '#ABCDEF']) {
  worst = Math.max(worst, ...['r', 'g', 'b'].map((k) => Math.abs(c(toOklchString(c(hex)))[k] - c(hex)[k])));
}
check('hex -> oklch -> rgb round trip within 1 channel step', worst <= 1.01, `worst ${worst.toFixed(3)}`);

// WCAG
check('black on white = 21:1', near(wcagRatio(black, white), 21, 1e-9), String(wcagRatio(black, white)));
check('same color = 1:1', near(wcagRatio(c('#777'), c('#777')), 1, 1e-12));
check('#767676 on white = 4.54:1 (the classic AA gray)', formatRatio(wcagRatio(c('#767676'), white)) === '4.54:1', formatRatio(wcagRatio(c('#767676'), white)));
check('#777777 on white = 4.47:1 (4.478 truncated, fails AA)', formatRatio(wcagRatio(c('#777777'), white)) === '4.47:1' && !wcagResults(wcagRatio(c('#777777'), white))[0].pass);
check('ratio is symmetrical', near(wcagRatio(c('#FF7A3D'), c('#0B1020')), wcagRatio(c('#0B1020'), c('#FF7A3D')), 1e-12));
check('floor display: 4.4999 shows 4.49', formatRatio(4.4999) === '4.49:1');
const r3 = wcagResults(3.5).map((r) => r.pass).join();
check('3.5 passes only AA large', r3 === 'false,true,false,false', r3);
const r7 = wcagResults(7).map((r) => r.pass).join();
check('7.0 passes all four', r7 === 'true,true,true,true', r7);
check('#0000FF on white = 8.59:1', formatRatio(wcagRatio(c('#0000FF'), white)) === '8.59:1', formatRatio(wcagRatio(c('#0000FF'), white)));

// APCA (G-4g)
const bw = apcaLc(black, white), wb = apcaLc(white, black);
check('APCA black text on white = Lc 106.04', near(bw, 106.04, 0.01), bw.toFixed(2));
check('APCA white text on black = Lc -107.88', near(wb, -107.88, 0.01), wb.toFixed(2));
check('APCA same color = 0', apcaLc(c('#777'), c('#777')) === 0);
check('APCA is polarity-aware (not symmetrical)', !near(Math.abs(bw), Math.abs(wb), 0.5));
const g = apcaLc(c('#767676'), white);
check('APCA #767676 on white ~ Lc 71.6 (hand-computed, regression value)', near(g, 71.6, 0.2), g.toFixed(2));
check('APCA tiny difference clamps to 0', apcaLc(c('#FEFEFE'), white) === 0);
check('guide: 106 -> body preferred, 50 -> headlines, 10 -> none', apcaGuide(106)?.min === 90 && apcaGuide(-50)?.min === 45 && apcaGuide(10) === null);

if (failed) {
  console.error(`\n${failed} check(s) failed.`);
  process.exit(1);
}
console.log('\ncolorMath: all checks passed.');
