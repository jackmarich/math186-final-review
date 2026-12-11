// Regression helpers + Section 12 — Least squares line & interpretation — HW 14 Q1, lecture warehouse/SCUBA
(function () {
  const sig = (x, d = 5) => String(Number(Number(x).toPrecision(d)));
  const pfmt = (p) => { if (p < 2e-16) return '< 2e-16'; if (p >= 1e-4) return sig(p, 3); const [m, e] = p.toExponential(2).split('e'); const ex = Number(e); return `${Number(m)}e${ex < 0 ? '-' : '+'}${String(Math.abs(ex)).padStart(2, '0')}`; };
  const stars = (p) => (p < 0.001 ? '***' : p < 0.01 ? '**' : p < 0.05 ? '*' : p < 0.1 ? '.' : '');
  const q7 = (xs, p) => { const a = xs.slice().sort((u, v) => u - v), h = (a.length - 1) * p, lo = Math.floor(h); return a[lo] + (h - lo) * ((a[Math.min(lo + 1, a.length - 1)]) - a[lo]); };
  const REG = {};
  REG.summary = (xs, ys, xn, yn) => {
    const m = S.lm(xs, ys);
    const qs = [0, 0.25, 0.5, 0.75, 1].map((p) => sig(q7(m.res, p), 4));
    const rows = [['(Intercept)', m.b0, m.se0, m.t0, m.p0], [xn, m.b1, m.se1, m.t1, m.p1]];
    const w = Math.max(11, xn.length);
    const coef = rows.map((r) => `${r[0].padEnd(w)} ${pad(sig(r[1], 6), 10)} ${pad(sig(r[2], 5), 10)} ${pad(sig(r[3], 4), 7)} ${pad(pfmt(r[4]), 8)} ${stars(r[4])}`).join('\n');
    const Fp = m.p1;
    m.out = `Call:\nlm(formula = ${yn} ~ ${xn})\n\nResiduals:\n${['Min', '1Q', 'Median', '3Q', 'Max'].map((s, i) => pad(s, Math.max(8, qs[i].length + 1))).join('')} \n${qs.map((s) => pad(s, 8)).join('')} \n\nCoefficients:\n${''.padEnd(w)}   Estimate Std. Error t value Pr(>|t|)    \n${coef}\n---\nSignif. codes:  0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1\n\nResidual standard error: ${sig(m.s, 4)} on ${m.df} degrees of freedom\nMultiple R-squared:  ${sig(m.r2, 4)},\tAdjusted R-squared:  ${sig(m.adjr2, 4)} \nF-statistic: ${sig(m.F, 4)} on 1 and ${m.df} DF,  p-value: ${pfmt(Fp)}`;
    return m;
  };
  REG.cortest = (xs, ys, xn, yn, alt = 'two.sided', lv = 0.95) => {
    const n = xs.length, r = S.cor(xs, ys), df = n - 2, t = r * Math.sqrt(df) / Math.sqrt(1 - r * r);
    const p = alt === 'greater' ? 1 - S.pt(t, df) : alt === 'less' ? S.pt(t, df) : 2 * (1 - S.pt(Math.abs(t), df));
    const z = Math.atanh(r), se = 1 / Math.sqrt(n - 3), c = S.qnorm(1 - (1 - lv) / 2);
    const L = Math.tanh(z - c * se), U = Math.tanh(z + c * se);
    const out = `\n\tPearson's product-moment correlation\n\ndata:  ${xn} and ${yn}\nt = ${sig(t)}, df = ${df}, p-value = ${pfmt(p).replace('< 2e-16', '< 2.2e-16')}\nalternative hypothesis: true correlation is ${alt === 'two.sided' ? 'not equal to' : alt === 'greater' ? 'greater than' : 'less than'} 0\n${Math.round(lv * 100)} percent confidence interval:\n ${sig(L, 7)} ${sig(U, 7)}\nsample estimates:\n      cor \n${pad(sig(r, 7), 10)} `;
    return { n, r, df, t, p, L, U, out };
  };
  REG.SC = [
    { x: 'height', y: 'price', xl: 'truss height (ft)', yl: 'sale price ($ per sq ft)', xr: [12, 36], b0: 24, b1: 0.99, sd: 1.4, unitX: 'ft', unitY: 'dollars per sq ft', zeroOK: false, ctx: 'warehouse' },
    { x: 'hours', y: 'score', xl: 'hours studied', yl: 'exam score', xr: [1, 15], b0: 55, b1: 2.6, sd: 6, unitX: 'hour', unitY: 'points', zeroOK: true, ctx: 'students' },
    { x: 'depth', y: 'dive_time', xl: 'depth (ft)', yl: 'maximum dive time (min)', xr: [50, 100], b0: 127, b1: -1.11, sd: 6, unitX: 'ft', unitY: 'minutes', zeroOK: false, ctx: 'dives' },
    { x: 'coffee', y: 'deaths', xl: 'yearly coffee consumption (liters)', yl: 'heart disease deaths', xr: [0.7, 9.1], b0: 266, b1: -24, sd: 40, unitX: 'liter', unitY: 'deaths', zeroOK: true, ctx: 'countries' },
    { x: 'age', y: 'price', xl: 'car age (years)', yl: 'price ($1000s)', xr: [1, 12], b0: 28, b1: -1.8, sd: 2.2, unitX: 'year', unitY: 'thousand dollars', zeroOK: true, ctx: 'used cars' },
    { x: 'temp', y: 'sales', xl: 'temperature (°F)', yl: 'ice cream sales ($)', xr: [55, 95], b0: -160, b1: 6.2, sd: 35, unitX: '°F', unitY: 'dollars', zeroOK: false, ctx: 'days' },
    { x: 'year', y: 'percent', xl: 'year', yl: 'percent of women paid hourly', xr: [1, 14], b0: 60.8, b1: 0.17, sd: 0.25, unitX: 'year', unitY: 'percentage points', zeroOK: true, ctx: 'years' },
  ];
  REG.data = (rng, sc, n, noiseMul = 1) => {
    const [lo, hi] = sc.xr, step = (hi - lo) / 40;
    const dec = hi - lo < 15 ? 1 : 0;
    const xs = Array.from({ length: n }, () => Number((lo + Math.round(rng() * 40) * step).toFixed(dec)));
    const ys = xs.map((x) => { let u = 0; for (let i = 0; i < 6; i++) u += rng(); return Number((sc.b0 + sc.b1 * x + (u - 3) * sc.sd * 1.41 * noiseMul).toFixed(sc.sd < 1 ? 2 : sc.sd < 5 ? 1 : 0)); });
    if (new Set(xs).size < 3) xs[0] = lo, xs[n - 1] = hi;
    return { xs, ys };
  };
  REG.svg = (pts, opts = {}) => {
    const W = 260, H = 170, P = 26;
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys, opts.zero ? 0 : Infinity), y1 = Math.max(...ys, opts.zero ? 0 : -Infinity);
    const X = (x) => P + (x - x0) / (x1 - x0 || 1) * (W - 2 * P), Y = (y) => H - P - (y - y0) / (y1 - y0 || 1) * (H - 2 * P);
    let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="max-width:100%;background:var(--card, transparent)" xmlns="http://www.w3.org/2000/svg"><rect x="${P}" y="${P / 2}" width="${W - 2 * P}" height="${H - 1.5 * P}" fill="none" stroke="currentColor" stroke-opacity=".25"/>`;
    if (opts.zero) s += `<line x1="${P}" x2="${W - P}" y1="${Y(0)}" y2="${Y(0)}" stroke="currentColor" stroke-dasharray="4 3" stroke-opacity=".6"/>`;
    if (opts.line) s += `<line x1="${X(x0)}" x2="${X(x1)}" y1="${Y(opts.line[0] + opts.line[1] * x0)}" y2="${Y(opts.line[0] + opts.line[1] * x1)}" stroke="#3b82f6" stroke-width="2"/>`;
    pts.forEach((p) => { s += `<circle cx="${X(p[0]).toFixed(1)}" cy="${Y(p[1]).toFixed(1)}" r="3" fill="currentColor" fill-opacity=".75"/>`; });
    s += `<text x="${W / 2}" y="${H - 4}" font-size="10" text-anchor="middle" fill="currentColor">${opts.xl || ''}</text><text x="10" y="${H / 2}" font-size="10" text-anchor="middle" fill="currentColor" transform="rotate(-90 10 ${H / 2})">${opts.yl || ''}</text></svg>`;
    return s;
  };
  window.REG = REG;
  const vec = (a) => `c(${a.join(', ')})`;
  const interpSlope = (sc, b1) => `The slope, ${S.r(b1, 4)}, represents the estimated change in the expected ${sc.yl.replace(/ \(.*\)/, '')} for a 1-${sc.unitX} increase in ${sc.xl.replace(/ \(.*\)/, '')}.`;
  REG.interpSlope = interpSlope;

  TOPICS.push({
    id: 'reg-line', num: 12, group: 'Regression & Correlation',
    title: 'The Least Squares Line', hw: 'HW 14 Q1–Q2 · lecture: warehouse, SCUBA',
    lesson: String.raw`
<p><b>Model:</b> \(Y = \beta_0 + \beta_1 x + \varepsilon\), with \(\varepsilon \sim N(0, \sigma)\). The <b>least squares regression line</b> (LSRL) is \(\hat y = \hat\beta_0 + \hat\beta_1 x\).</p>
<div class="keybox"><b>Least squares idea (HW 14):</b> "A line fits the data well if the vertical distances from the observed points to the line are small. To measure the fit, square each distance and sum them all. The best-fitting line is the one with the smallest total of squared distances." It minimizes \(SSE = \sum e_i^2\).
\[\hat\beta_1 = \frac{S_{xy}}{S_{xx}} = \frac{\sum(x_i - \bar x)(y_i - \bar y)}{\sum (x_i - \bar x)^2} \qquad \hat\beta_0 = \bar y - \hat\beta_1 \bar x\]
Residual: \(e_i = y_i - \hat y_i\) (observed − predicted).</div>
<h3>Interpretations (her templates)</h3>
<ul><li><b>Slope:</b> "The slope, 0.987, represents the estimated change in expected sale price for a 1-ft increase in truss height."</li>
<li><b>Intercept:</b> "The intercept, β̂₀, represents the expected y when x is 0." If x = 0 is unrealistic: "…is necessary for the regression equation but does not have a practical interpretation, since a warehouse with truss height x = 0 ft is not realistic."</li></ul>
<h3>Prediction</h3>
<p><b>Interpolation</b> (x inside the data's range) is safe. <b>Extrapolation</b> (x outside the range) is risky: the line may no longer be a valid model.</p>
<pre class="rcode">mod &lt;- lm(formula = y ~ x)
mod$coefficients                         # (Intercept) and slope
new_df &lt;- data.frame(x = c(25, 26))      # x: match the column name
predict(mod, newdata = new_df)
mod$coefficients[1] + mod$coefficients[2] * 25   # same thing by hand
resid(mod)                               # residuals; predict(mod) gives fitted values</pre>
<div class="trap"><b>Traps:</b> (1) <code>lm(y ~ x)</code>: the <b>response comes first</b>. HW 14 Q3's key says Y = heart rate but codes it backwards; with Y = heart rate the line is \(\hat y = 193.88 - 1.4946x\). (2) HW 14 Q4's key writes "−0.1656" but the slope is <b>+0.1656</b>. (3) Residual = observed − predicted, not the reverse. (4) HW 14 Q1(d): the largest residual <i>in size</i> is observation 2 (−5.87), not 11.</div>`,
    problems: [
      () => {
        const x = [50, 60, 70, 80, 90, 100], y = [80, 55, 45, 35, 25, 22];
        const m = S.lm(x, y), sxx = x.reduce((a, v) => a + (v - 75) ** 2, 0), sxy = x.reduce((a, v, i) => a + (v - 75) * (y[i] - m.my), 0);
        return {
          title: 'SCUBA dives (lecture)',
          text: `<p>x = depth (ft), y = maximum dive time (min).</p>${UI.table([['x', ...x], ['y', ...y]])}<pre class="rcode">x &lt;- 5:10 * 10\ny &lt;- c(80, 55, 45, 35, 25, 22)\nSxx &lt;- sum((x - mean(x))^2)\nSxy &lt;- sum((x - mean(x)) * (y - mean(y)))</pre>`,
          parts: [
            { label: '(a) \\(S_{xx}\\)', answer: sxx, tol: 0.01 },
            { label: '(b) \\(S_{xy}\\)', answer: sxy, tol: 0.01 },
            { label: '(c) \\(\\hat\\beta_1\\)', answer: m.b1 },
            { label: '(d) \\(\\hat\\beta_0\\)', answer: m.b0 },
            { label: '(e) Predicted dive time at 95 ft', answer: m.b0 + m.b1 * 95 },
            { label: '(f) The residual for the dive at 50 ft', answer: 80 - (m.b0 + m.b1 * 50) },
            { label: '(g) Should we predict for 110 ft?', type: 'mc', choices: ['No: 110 is outside the data range (extrapolation)', 'Yes: the line works for any depth'], answer: 0 },
          ],
          solution: String.raw`<ul><li>(a)–(b) \(\bar x = 75\), \(\bar y = ${S.r(m.my)}\); \(S_{xx} = ${sxx}\), \(S_{xy} = ${S.r(sxy)}\)</li>
<li>(c) \(\hat\beta_1 = ${S.r(sxy)}/${sxx} = ${S.r(m.b1, 6)}\). (d) \(\hat\beta_0 = ${S.r(m.my)} - (${S.r(m.b1, 6)})(75) = ${S.r(m.b0, 6)}\)</li>
<li>(e) \(\hat y = 127.238 - 1.114(95) = ${S.r(m.b0 + m.b1 * 95)}\) (interpolation: 95 is inside 50–100).</li>
<li>(f) \(e = 80 - 71.524 = ${S.r(80 - (m.b0 + m.b1 * 50))}\)</li><li>(g) 110 > 100, the max depth observed: extrapolation.</li></ul>
<p>Slope: the estimated decrease in maximum dive time for a 1-ft increase in depth is about 1.114 minutes. The intercept 127.24 has no practical interpretation (a 0-ft dive isn't realistic).</p>`,
          r: `x <- 5:10 * 10\ny <- c(80, 55, 45, 35, 25, 22)\nSxx <- sum((x - mean(x))^2)\nSxy <- sum((x - mean(x)) * (y - mean(y)))\nbeta_1_hat <- Sxy / Sxx\nbeta_0_hat <- mean(y) - beta_1_hat * mean(x)\nc(beta_0_hat, beta_1_hat)\nmod <- lm(y ~ x)\npredict(mod, newdata = data.frame(x = 95))\nresid(mod)`,
        };
      },
      (rng) => {
        const sc = rng.pick(REG.SC), n = rng.int(8, 12);
        const { xs, ys } = REG.data(rng, sc, n);
        const m = S.lm(xs, ys);
        const lo = Math.min(...xs), hi = Math.max(...xs);
        const xin = Number((lo + (hi - lo) * rng.pick([0.3, 0.45, 0.6, 0.75])).toFixed(1));
        const xout = Number((hi + (hi - lo) * 0.8).toFixed(0));
        const i = rng.int(0, n - 1);
        return {
          title: `Fit the line: ${sc.ctx}`,
          text: `<p>x = ${sc.xl}, y = ${sc.yl}.</p><pre class="rcode">${sc.x} &lt;- ${vec(xs)}\n${sc.y} &lt;- ${vec(ys)}\nmod &lt;- lm(${sc.y} ~ ${sc.x})\nmod$coefficients</pre><pre class="rcode">(Intercept) ${sc.x.padStart(12)} \n${pad(sig(m.b0, 8), 11)} ${pad(sig(m.b1, 8), 12)} </pre>`,
          parts: [
            { label: '(a) The slope \\(\\hat\\beta_1\\)', answer: m.b1 },
            { label: `(b) Predicted y when x = ${xin}`, answer: m.b0 + m.b1 * xin },
            { label: `(c) The residual for observation ${i + 1} (x = ${xs[i]}, y = ${ys[i]})`, answer: ys[i] - (m.b0 + m.b1 * xs[i]) },
            { label: '(d) The correct slope interpretation', type: 'mc', choices: [interpSlope(sc, m.b1), `The slope, ${S.r(m.b1, 4)}, is the expected ${sc.yl.replace(/ \(.*\)/, '')} when ${sc.xl.replace(/ \(.*\)/, '')} is 0.`, `The slope, ${S.r(m.b1, 4)}, is the percent of variation in y explained by x.`], answer: 0 },
            { label: `(e) Is predicting at x = ${xout} reliable?`, type: 'mc', choices: ['No: extrapolation outside the data range', 'Yes: interpolation'], answer: 0 },
            { label: '(f) Does the intercept have a practical interpretation here?', type: 'mc', choices: ['Yes', 'No: x = 0 is far outside the data / unrealistic'], answer: sc.zeroOK && lo <= 2 ? 0 : 1 },
          ],
          solution: String.raw`<ul><li>(a) \(\hat y = ${S.r(m.b0)} ${m.b1 < 0 ? '-' : '+'} ${S.r(Math.abs(m.b1))}x\)</li>
<li>(b) \(${S.r(m.b0)} + (${S.r(m.b1)})(${xin}) = ${S.r(m.b0 + m.b1 * xin)}\), or <code>predict(mod, newdata = data.frame(${sc.x} = ${xin}))</code></li>
<li>(c) \(e = ${ys[i]} - ${S.r(m.b0 + m.b1 * xs[i])} = ${S.r(ys[i] - (m.b0 + m.b1 * xs[i]))}\)</li>
<li>(d) ${interpSlope(sc, m.b1)}</li><li>(e) The data cover ${lo} to ${hi}; ${xout} is outside, so it's extrapolation.</li>
<li>(f) ${sc.zeroOK && lo <= 2 ? `x = 0 is close to the data, so it's the expected ${sc.yl.replace(/ \(.*\)/, '')} when ${sc.xl.replace(/ \(.*\)/, '')} is 0.` : 'x = 0 is not realistic / far outside the data, so the intercept is necessary for the equation but has no practical interpretation.'}</li></ul>`,
          r: `${sc.x} <- ${vec(xs)}\n${sc.y} <- ${vec(ys)}\nmod <- lm(${sc.y} ~ ${sc.x})\nmod$coefficients\npredict(mod, newdata = data.frame(${sc.x} = ${xin}))\nresid(mod)`,
        };
      },
      (rng) => {
        const n = rng.int(5, 7);
        const xs = rng.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]).slice(0, n).sort((a, b) => a - b);
        const b0 = rng.int(1, 10), b1 = rng.pick([-2, -1.5, 1, 2, 3]);
        const ys = xs.map((x) => b0 + b1 * x + rng.int(-3, 3));
        const m = S.lm(xs, ys);
        const xb = S.avg(xs), yb = S.avg(ys);
        const sxx = xs.reduce((a, x) => a + (x - xb) ** 2, 0), sxy = xs.reduce((a, x, i) => a + (x - xb) * (ys[i] - yb), 0);
        return {
          title: 'Least squares by hand',
          text: `${UI.table([['x', ...xs], ['y', ...ys]])}<p>Compute the least squares line by hand (or with R as a calculator).</p>`,
          parts: [
            { label: '(a) \\(\\bar x\\)', answer: xb }, { label: '(b) \\(\\bar y\\)', answer: yb },
            { label: '(c) \\(S_{xx}\\)', answer: sxx }, { label: '(d) \\(S_{xy}\\)', answer: sxy },
            { label: '(e) \\(\\hat\\beta_1\\)', answer: m.b1 }, { label: '(f) \\(\\hat\\beta_0\\)', answer: m.b0 },
            { label: '(g) SSE (sum of squared residuals)', answer: m.sse },
          ],
          solution: String.raw`<ul><li>\(\bar x = ${S.r(xb)}\), \(\bar y = ${S.r(yb)}\)</li><li>\(S_{xx} = ${S.r(sxx)}\), \(S_{xy} = ${S.r(sxy)}\)</li>
<li>\(\hat\beta_1 = ${S.r(sxy)}/${S.r(sxx)} = ${S.r(m.b1)}\); \(\hat\beta_0 = ${S.r(yb)} - (${S.r(m.b1)})(${S.r(xb)}) = ${S.r(m.b0)}\)</li>
<li>SSE = \(\sum (y_i - \hat y_i)^2 = ${S.r(m.sse)}\). No other line has a smaller SSE.</li></ul>`,
          r: `x <- ${vec(xs)}\ny <- ${vec(ys)}\nSxx <- sum((x - mean(x))^2)\nSxy <- sum((x - mean(x)) * (y - mean(y)))\nSxy / Sxx\nmean(y) - Sxy / Sxx * mean(x)\nsum(resid(lm(y ~ x))^2)`,
        };
      },
    ],
  });
  function pad(s, n) { return String(s).padStart(n); }
})();
