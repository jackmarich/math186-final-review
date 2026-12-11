// Section 14 — Correlation, the correlation test, assumptions & residual plots — HW 14 Q2–Q3, Lab 13
(function () {
  const vec = (a) => `c(${a.join(', ')})`;
  function pattern(rng, kind) {
    const pts = [];
    for (let i = 0; i < 40; i++) {
      const x = 1 + rng() * 9; const z = (rng() + rng() + rng() - 1.5) * 1.4;
      const e = kind === 'good' ? z : kind === 'fan' ? z * x * 0.35 : kind === 'curve' ? (x - 5.5) ** 2 * 0.35 - 2.6 + z * 0.4 : z;
      pts.push([x, e]);
    }
    return pts;
  }
  const PAT = { good: 'Random scatter around 0 with constant spread: linearity and constant variance look OK', fan: 'Spread grows with the fitted values (fan shape): non-constant variance', curve: 'Curved (U-shaped) pattern: the relationship is not linear' };
  TOPICS.push({
    id: 'reg-cor', num: 14, group: 'Regression & Correlation',
    title: 'Correlation Test & Assumptions', hw: 'HW 14 Q2–Q3 · Lab 13 · residual diagnostics',
    lesson: String.raw`
<h3>Correlation r</h3>
<p>\(r = \dfrac{S_{xy}}{\sqrt{S_{xx}S_{yy}}}\) measures the <b>strength and direction of a LINEAR relationship</b>: \(-1 \le r \le 1\); near ±1 is strong, near 0 is weak; the sign gives the direction. <code>cor(x, y)</code> = <code>cor(y, x)</code>. Squaring r gives R².</p>
<p>r near 0 doesn't mean "no relationship": <code>y &lt;- 2 * sin(x)^2 - 3</code> has r = 0.26 but a strong <i>nonlinear</i> pattern. One outlier can drop r a lot (cars: 0.807 → 0.674).</p>
<div class="keybox"><b>Correlation test (five steps)</b>
<ol style="margin:6px 0 0"><li>\(H_0: \rho = 0\) vs \(H_a: \rho \ne 0\) (or > 0, < 0)</li>
<li>Assumptions: random sample; linearity (scatterplot); normality (<code>qqnorm</code>, <code>qqline</code>, <code>shapiro.test</code> on each variable); constant variance; independent pairs</li>
<li>\(t = \dfrac{r\sqrt{n-2}}{\sqrt{1-r^2}}\), df = n − 2</li>
<li>p-value from \(t_{n-2}\): <code>2 * (1 - pt(abs(t), df = n - 2))</code></li>
<li>Significant → "There is a significant linear relationship between x and y." Not → "There is insufficient evidence of a significant linear relationship."</li></ol>
The correlation t and p-value are <b>identical</b> to the slope test in <code>summary(lm)</code>.</div>
<pre class="rcode">cor.test(x = year, y = family_member, alternative = "two.sided", conf.level = 0.95)
t = -3.6588, df = 5, p-value = 0.01461     # reject H0: r = -0.853 is significant</pre>
<h3>Regression assumptions (check with the residuals)</h3>
${UI.table([['Assumption', 'Meaning', 'Check'], ['Linearity', 'E(ε) = 0 for each x', 'Residuals vs fitted: no curve'], ['Normality', 'ε is normal', 'Q-Q plot (points near the line), shapiro.test (large p = OK)'], ['Constant variance', 'Var(ε) = σ² for every x', 'Residuals vs fitted: no fan'], ['Independence', 'ε values independent', 'How the data were collected']])}
<p>R: <code>plot(mod, which = 1)</code> (residuals vs fitted), <code>plot(mod, which = 2)</code> (normal Q-Q). Ideally residuals are randomly scattered around a horizontal line at 0.</p>
<div class="trap"><b>Traps:</b> (1) Lab 13's mtcars test used <code>conf.level = 0.99</code> (α = 0.01) and got p = 0.0171: <b>not</b> significant at 1%. (2) <code>shapiro.test</code>: a <i>small</i> p-value means <i>not</i> normal. (3) A high R² doesn't prove the assumptions hold.</div>`,
    problems: [
      () => {
        const year = [1969, 1973, 1975, 1979, 1983, 1988, 1991], fam = [4, 3.6, 3.2, 3, 3, 3, 2.9];
        const C = REG.cortest(year, fam, 'year', 'family_member'), m = S.lm(year, fam);
        return {
          title: 'Family members in college (HW 14 Q2)',
          text: `<pre class="rcode">year &lt;- ${vec(year)}\nfamily_member &lt;- ${vec(fam)}\ncor.test(x = year, y = family_member, conf.level = 0.95, alternative = "two.sided")\n${C.out}</pre>`,
          parts: [
            { label: '(a) r', answer: C.r },
            { label: '(b) Verify t with \\(r\\sqrt{n-2}/\\sqrt{1-r^2}\\)', answer: C.t },
            { label: '(c) Degrees of freedom', answer: 5, tol: 0 },
            { label: '(d) At α = 0.05: is there a significant linear relationship?', type: 'mc', choices: ['Yes: p = 0.0146 < 0.05, reject H₀: ρ = 0', 'No'], answer: 0 },
            { label: '(e) Predicted members for 1970', answer: m.b0 + m.b1 * 1970 },
            { label: '(f) Is a prediction for 1995 reliable?', type: 'mc', choices: ['No: 1995 is outside 1969–1991 (extrapolation)', 'Yes'], answer: 0 },
            { label: '(g) R²', answer: C.r * C.r },
          ],
          solution: String.raw`<ul><li>(a) r = ${S.r(C.r)}: strong negative linear relationship.</li><li>(b) \(${S.r(C.r)}\sqrt5/\sqrt{1 - ${S.r(C.r * C.r)}} = ${S.r(C.t)}\) (c) n − 2 = 5</li>
<li>(d) Reject H₀; the correlation coefficient is significantly different from zero, so there is a significant linear relationship.</li>
<li>(e) \(\hat y = 88.7206 - 0.04318(1970) = ${S.r(m.b0 + m.b1 * 1970)}\). <i>(The key used 1968, which is outside the range the question asked for.)</i></li>
<li>(f) Extrapolation. (g) \(r^2 = ${S.r(C.r * C.r)}\)</li></ul>`,
          r: `year <- ${vec(year)}\nfamily_member <- ${vec(fam)}\ncor.test(x = year, y = family_member, conf.level = 0.95, alternative = "two.sided")\nmod <- lm(family_member ~ year)\npredict(mod, newdata = data.frame(year = 1970))`,
        };
      },
      (rng) => {
        const sc = rng.pick(REG.SC), n = rng.int(8, 30);
        const { xs, ys } = REG.data(rng, sc, n, rng.pick([0.7, 2, 5, 9]));
        const lv = rng.pick([0.9, 0.95, 0.99]), a = Number((1 - lv).toFixed(2));
        const C = REG.cortest(xs, ys, sc.x, sc.y, 'two.sided', lv);
        return {
          title: `cor.test: ${sc.ctx}`,
          text: `<p>x = ${sc.xl}, y = ${sc.yl}.</p><pre class="rcode">cor.test(x = ${sc.x}, y = ${sc.y}, alternative = "two.sided", conf.level = ${lv})\n${C.out}</pre>`,
          parts: [
            { label: '(a) The sample size', answer: n, tol: 0 },
            { label: '(b) R² for the regression of y on x', answer: C.r * C.r },
            { label: '(c) The slope t value in <code>summary(lm(' + sc.y + ' ~ ' + sc.x + '))</code> would be', answer: C.t },
            { label: `(d) Conclusion at α = ${a}`, type: 'mc', choices: ['There is a significant linear relationship (reject H₀: ρ = 0)', 'There is insufficient evidence of a significant linear relationship'], answer: C.p < a ? 0 : 1 },
            { label: '(e) Describe the strength/direction', type: 'mc', choices: ['strong positive', 'weak positive', 'weak negative', 'strong negative'], answer: C.r >= 0 ? (C.r > 0.7 ? 0 : 1) : (C.r < -0.7 ? 3 : 2) },
          ],
          solution: String.raw`<ul><li>(a) df = n − 2 = ${C.df} → n = ${n}</li><li>(b) \(r^2 = ${S.r(C.r)}^2 = ${S.r(C.r * C.r)}\)</li><li>(c) The same t: ${S.r(C.t)} (slope test ⇔ correlation test).</li>
<li>(d) p = ${S.r(C.p, 5)} ${C.p < a ? '&lt;' : '≥'} α = ${a} → ${C.p < a ? 'reject H₀: significant linear relationship' : 'do not reject H₀: insufficient evidence of a linear relationship'}.${C.p < a ? '' : ' (The CI for ρ contains 0.)'}</li>
<li>(e) |r| = ${S.r(Math.abs(C.r), 3)} → ${Math.abs(C.r) > 0.7 ? 'strong' : 'weak/moderate'} ${C.r >= 0 ? 'positive' : 'negative'}.</li></ul>`,
          r: `${sc.x} <- ${vec(xs)}\n${sc.y} <- ${vec(ys)}\ncor.test(x = ${sc.x}, y = ${sc.y}, alternative = "two.sided", conf.level = ${lv})`,
        };
      },
      (rng) => {
        const kinds = rng.shuffle(['good', 'fan', 'curve']);
        const k1 = kinds[0], k2 = kinds[1];
        const keys = Object.keys(PAT);
        return {
          title: 'Residual diagnostics',
          text: `<p>Two residual-vs-fitted plots from different models:</p><div style="display:flex;gap:12px;flex-wrap:wrap"><div><b>Plot A</b><br>${REG.svg(pattern(rng, k1), { zero: true, xl: 'Fitted values', yl: 'Residuals' })}</div><div><b>Plot B</b><br>${REG.svg(pattern(rng, k2), { zero: true, xl: 'Fitted values', yl: 'Residuals' })}</div></div>`,
          parts: [
            { label: '(a) What does Plot A show?', type: 'mc', choices: keys.map((k) => PAT[k]), answer: keys.indexOf(k1) },
            { label: '(b) What does Plot B show?', type: 'mc', choices: keys.map((k) => PAT[k]), answer: keys.indexOf(k2) },
            { label: '(c) Which plot checks normality of the residuals?', type: 'mc', choices: ['A normal Q-Q plot: <code>plot(mod, which = 2)</code>', 'Residuals vs fitted: <code>plot(mod, which = 1)</code>', 'A histogram of x'], answer: 0 },
            { label: '(d) <code>shapiro.test(res)</code> gives p-value = 0.91. Conclusion?', type: 'mc', choices: ['No evidence against normality: the residuals look normal', 'The residuals are not normal'], answer: 0 },
            { label: '(e) r = 0.26 for <code>y &lt;- 2 * sin(x)^2 - 3</code>. So…', type: 'mc', choices: ['x and y are related, but not linearly', 'x and y are unrelated', 'The relationship is strongly linear'], answer: 0 },
          ],
          solution: String.raw`<ul><li>(a) ${PAT[k1]}.</li><li>(b) ${PAT[k2]}.</li><li>(c) The normal Q-Q plot (points should fall near the line).</li>
<li>(d) A large p-value → do not reject normality.</li><li>(e) r only measures <b>linear</b> relationships.</li></ul>`,
        };
      },
    ],
  });
})();
