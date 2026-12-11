// Section 13 — Reading summary(lm): slope test, R², residual SE, outliers — HW 14 Q1 & Q4, lecture warehouse/coffee
(function () {
  const vec = (a) => `c(${a.join(', ')})`;
  const HAWK_R = [74, 66, 81, 52, 73, 62, 52, 45, 62, 46, 60, 46, 38], HAWK_N = [5, 6, 8, 11, 12, 15, 16, 17, 18, 18, 19, 20, 20];
  TOPICS.push({
    id: 'reg-summary', num: 13, group: 'Regression & Correlation',
    title: 'summary(lm): Slope Test, R² & Outliers', hw: 'HW 14 Q1 & Q4 · lecture: warehouse, coffee',
    lesson: String.raw`
<h3>Reading <code>summary(mod)</code></h3>
<pre class="rcode">Coefficients:
            Estimate Std. Error t value Pr(>|t|)    
(Intercept) 23.77215    1.11347   21.35 1.03e-13 ***
x            0.98715    0.04684   21.07 1.27e-13 ***

Residual standard error: 1.416 on 17 degrees of freedom
Multiple R-squared:  0.9631,	Adjusted R-squared:  0.961 
F-statistic: 444.1 on 1 and 17 DF,  p-value: 1.271e-13</pre>
<ul><li>Row <code>x</code>: \(\hat\beta_1\) = Estimate, \(S_{\hat\beta_1}\) = Std. Error, <b>t value = Estimate / Std. Error</b>, Pr(>|t|) = two-sided p-value.</li>
<li>Residual standard error \(s = \sqrt{SSE/(n-2)}\) on \(n - 2\) df → \(n = df + 2\). Divide by \(n-2\) because the model estimates two parameters.</li>
<li>F = t² for the slope (same p-value).</li></ul>
<div class="keybox"><b>Slope test:</b> \(H_0: \beta_1 = 0\) (the mean of Y doesn't depend on x) vs \(H_a: \beta_1 \ne 0\). \(t = \hat\beta_1/S_{\hat\beta_1}\), df = n − 2. If p-value &lt; α: "reject H₀ and conclude that the slope β₁ is significantly different from 0. This provides evidence of a significant linear relationship."</div>
<div class="keybox"><b>R²</b> \(= 1 - SSE/SST\), between 0 and 1. "Approximately 96.3% of the variation in sale price can be explained by the variation in truss height, using the best-fit regression line." And \(R^2 = r^2\). A high R² doesn't mean the assumptions hold, so still check the residuals.</div>
<h3>Outliers (2s rule)</h3>
<pre class="rcode">sum_mod &lt;- summary(mod)
sum_mod$sigma                          # s, the residual standard error
abs(resid(mod)) &gt; 2 * sum_mod$sigma    # TRUE = outlier</pre>
<p>An <b>influential point</b> changes the slope noticeably when you remove it: refit without it (<code>x[-11]</code>) and compare the coefficients. <b>Leverage points</b> have unusual x values.</p>
<div class="trap"><b>Traps:</b> (1) The lecture's SCUBA slide computes <code>sqrt(SSE / 6-2)</code>, which R reads as \(\sqrt{SSE/6 - 2}\). The correct value is <code>sqrt(SSE / (6-2))</code> = 6.528, so 2s = 13.06, not 10.28. Same conclusion (no outliers). (2) Use the <b>absolute value</b> of residuals. (3) The intercept's p-value doesn't test the relationship; use the <b>slope row</b>.</div>`,
    problems: [
      () => {
        const m = REG.summary(HAWK_R, HAWK_N, 'return', 'new');
        const big = m.res.reduce((b, e, i) => (Math.abs(e) > Math.abs(m.res[b]) ? i : b), 0);
        return {
          title: 'Sparrow hawks (HW 14 Q1)',
          text: `<p>x = percent of adult sparrow hawks that return, y = percent of new adults, 13 colonies.</p><pre class="rcode">return &lt;- ${vec(HAWK_R)}\nnew &lt;- ${vec(HAWK_N)}\nmod &lt;- lm(new ~ return)\nsummary(mod)\n\n${m.out}</pre>`,
          parts: [
            { label: '(a) The slope', answer: m.b1 },
            { label: '(b) R² (as a decimal)', answer: m.r2 },
            { label: '(c) The p-value for H₀: β₁ = 0', answer: m.p1 },
            { label: '(d) The cutoff 2s for outliers', answer: 2 * m.s },
            { label: '(e) Which observation has the largest residual in absolute value?', answer: big + 1, tol: 0 },
            { label: '(f) Predicted percent new when 70% return', answer: m.b0 + m.b1 * 70 },
            { label: '(g) How well does the line fit?', type: 'mc', choices: ['About 56% of the variation in percent new is explained by percent return: substantial but not perfect', 'Perfectly: R² is close to 1', 'Not at all: the slope isn\'t significant'], answer: 0 },
          ],
          solution: String.raw`<ul><li>(a) \(\hat y = 31.934 - 0.304x\). For a 1-percentage-point increase in returning hawks, the expected percent of new hawks drops by about 0.304.</li>
<li>(b) R² = ${S.r(m.r2)}: about 56% of the variation in percent new is explained by percent return.</li>
<li>(c) p = ${S.r(m.p1, 5)} &lt; 0.05 → the slope is significantly different from 0.</li>
<li>(d) 2s = 2(${S.r(m.s)}) = ${S.r(2 * m.s)}</li>
<li>(e) Observation ${big + 1}: residual ${S.r(m.res[big])}. <i>(The posted key named observation 11 (5.31), the largest <b>positive</b> residual.)</i> Since ${S.r(Math.abs(m.res[big]))} &lt; ${S.r(2 * m.s)}, there are no outliers.</li>
<li>(f) \(31.934 - 0.304(70) = ${S.r(m.b0 + m.b1 * 70)}\)% (70 is inside 38–81: interpolation).</li></ul>`,
          r: `return <- ${vec(HAWK_R)}\nnew <- ${vec(HAWK_N)}\nmod <- lm(new ~ return)\nsum_mod <- summary(mod)\nsum_mod\nmod$residuals\n2 * sum_mod$sigma\nmod$coefficients[1] + mod$coefficients[2] * 70`,
        };
      },
      (rng) => {
        const sc = rng.pick(REG.SC), n = rng.int(10, 25);
        const { xs, ys } = REG.data(rng, sc, n, rng.pick([0.6, 1, 2, 4]));
        const m = REG.summary(xs, ys, sc.x, sc.y);
        const a = rng.pick([0.01, 0.05]);
        return {
          title: `Read the output: ${sc.ctx}`,
          text: `<p>x = ${sc.xl}, y = ${sc.yl}.</p><pre class="rcode">mod &lt;- lm(${sc.y} ~ ${sc.x})\nsummary(mod)\n\n${m.out}</pre>`,
          parts: [
            { label: '(a) The sample size n', answer: n, tol: 0 },
            { label: '(b) The slope\'s t value (Estimate ÷ Std. Error)', answer: m.t1 },
            { label: `(c) At α = ${a}, is the slope significant?`, type: 'mc', choices: ['Yes: reject H₀: β₁ = 0', 'No: do not reject H₀: β₁ = 0'], answer: m.p1 < a ? 0 : 1 },
            { label: '(d) The correlation r', answer: m.r },
            { label: '(e) Percent of variation in y explained by x', answer: m.r2 * 100, tol: 0.06 },
            { label: '(f) The residual standard error s', answer: m.s },
          ],
          solution: String.raw`<ul><li>(a) df = ${m.df} = n − 2 → n = ${n}.</li><li>(b) \(${S.r(m.b1, 5)}/${S.r(m.se1, 4)} = ${S.r(m.t1, 4)}\)</li>
<li>(c) p = ${S.r(m.p1, 5)} ${m.p1 < a ? '&lt;' : '≥'} ${a} → ${m.p1 < a ? 'reject H₀: the slope is significantly different from 0, evidence of a significant linear relationship' : 'do not reject H₀: not sufficient evidence of a linear relationship'}.</li>
<li>(d) \(r = ${m.b1 < 0 ? '-' : '+'}\sqrt{R^2} = ${S.r(m.r)}\) (sign of the slope).</li>
<li>(e) Approximately ${S.r(m.r2 * 100, 1)}% of the variation in ${sc.yl.replace(/ \(.*\)/, '')} can be explained by the variation in ${sc.xl.replace(/ \(.*\)/, '')}, using the best-fit regression line.</li><li>(f) s = ${S.r(m.s)}</li></ul>`,
          r: `${sc.x} <- ${vec(xs)}\n${sc.y} <- ${vec(ys)}\nmod <- lm(${sc.y} ~ ${sc.x})\nsummary(mod)`,
        };
      },
      (rng) => {
        const n = rng.int(8, 12);
        const xs = Array.from({ length: n }, (_, i) => i + 1 + rng.int(0, 1));
        const ys = xs.map((x) => Number((10 + 2 * x + (rng() - 0.5) * 3).toFixed(1)));
        const k = rng.int(1, n - 2), bump = rng.pick([9, -9, 12, -12, 2.5]);
        ys[k] = Number((ys[k] + bump).toFixed(1));
        const m = S.lm(xs, ys), out = m.res.map((e) => Math.abs(e) > 2 * m.s);
        const nOut = out.filter(Boolean).length;
        return {
          title: 'The 2s outlier rule',
          text: `<pre class="rcode">x &lt;- ${vec(xs)}\ny &lt;- ${vec(ys)}\nmod &lt;- lm(y ~ x)\nsum_mod &lt;- summary(mod)\nsum_mod$sigma\n[1] ${S.r(m.s, 6)}\nround(resid(mod), 3)\n${m.res.map((e) => S.r(e, 3)).join('  ')}</pre>`,
          parts: [
            { label: '(a) The cutoff 2s', answer: 2 * m.s },
            { label: '(b) How many points are outliers by the 2s rule?', answer: nOut, tol: 0 },
            { label: '(c) What does <code>abs(resid(mod)) &gt; 2 * sum_mod$sigma</code> return?', type: 'mc', choices: ['TRUE/FALSE for each point: TRUE means outlier', 'The number of outliers', 'The residual standard error'], answer: 0 },
            { label: '(d) How do you check whether a point is influential?', type: 'mc', choices: ['Remove it, refit, and see whether the slope changes noticeably', 'Check whether its residual is positive', 'Compute R² with it included'], answer: 0 },
          ],
          solution: String.raw`<ul><li>(a) 2 × ${S.r(m.s)} = ${S.r(2 * m.s)}</li><li>(b) Residuals with |e| > ${S.r(2 * m.s)}: ${nOut ? m.res.map((e, i) => (Math.abs(e) > 2 * m.s ? `point ${i + 1} (${S.r(e, 3)})` : null)).filter(Boolean).join(', ') : 'none'}.</li>
<li>(c) A logical vector, one TRUE/FALSE per observation.</li><li>(d) Influential = strong effect on the slope; refit with <code>x[-k]</code>, <code>y[-k]</code> and compare.</li></ul>`,
          r: `x <- ${vec(xs)}\ny <- ${vec(ys)}\nmod <- lm(y ~ x)\nsum_mod <- summary(mod)\nsum_mod$sigma\nabs(resid(mod)) > 2 * sum_mod$sigma`,
        };
      },
    ],
  });
})();
