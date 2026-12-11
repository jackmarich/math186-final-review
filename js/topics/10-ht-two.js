// Section 10 — Two-sample (Welch) and paired t tests — HW 13 Q2–Q4, lecture sports/hypnotism/shot-put, Lab 12
(function () {
  const { pT, rT, sym, decideMC, concl } = window.HT;
  const word = { '>': 'greater than', '<': 'less than', '≠': 'different from' };
  const welch = (s1, n1, s2, n2) => { const a = s1 * s1 / n1, b = s2 * s2 / n2; return (a + b) ** 2 / (a * a / (n1 - 1) + b * b / (n2 - 1)); };
  const PAIRS = [
    ['pain sensory rate', 'Before', 'After', [6.6, 6.5, 9.0, 10.3, 11.3, 8.1, 6.3, 11.6], [6.8, 2.4, 7.4, 8.5, 8.1, 6.1, 3.4, 2.0]],
    ['cholesterol', 'starting', 'ending', [140, 220, 110, 240, 200, 180, 190, 360, 280, 260], [140, 230, 120, 220, 190, 150, 200, 300, 300, 240]],
    ['shot-put distance', 'dominant', 'weaker', [30, 26, 34, 17, 19, 26, 20], [28, 14, 27, 18, 17, 26, 16]],
    ['typing speed', 'after', 'before', [52, 61, 48, 70, 55, 66, 59, 63, 50], [49, 58, 47, 64, 55, 60, 57, 60, 51]],
  ];
  TOPICS.push({
    id: 'ht-two', num: 10, group: 'Hypothesis Testing',
    title: 'Two-Sample & Paired t-Tests', hw: 'HW 13 Q2–Q4 · Lab 12 · lecture: sports, hypnotism, shot-put',
    lesson: String.raw`
<h3>Independent samples: Welch's two-sample t-test</h3>
<div class="keybox">\(H_0: \mu_1 = \mu_2\). Two independent SRSs; small samples need roughly normal populations (large samples: CLT).
\[t = \frac{(\bar x_1 - \bar x_2) - 0}{\sqrt{s_1^2/n_1 + s_2^2/n_2}}, \qquad \nu = \frac{\left(\frac{s_1^2}{n_1} + \frac{s_2^2}{n_2}\right)^2}{\frac{(s_1^2/n_1)^2}{n_1 - 1} + \frac{(s_2^2/n_2)^2}{n_2-1}}\ \text{(Welch df, may not be a whole number)}\]</div>
<pre class="rcode">tst.stat &lt;- ((2 - 3.2) - 0) / sqrt(0.866^2 / 9 + 1^2 / 16)      # -3.14239
se1 &lt;- 0.866^2 / 9
se2 &lt;- 1^2 / 16
nu &lt;- (se1 + se2)^2 / ((se1^2) / (9 - 1) + se2^2 / (16 - 1))   # 18.85
2 * (1 - pt(abs(tst.stat), df = nu))                            # 0.0054</pre>
<h3>Paired (matched) samples</h3>
<div class="keybox">Two measurements on the <b>same</b> person/object are not independent, so work with the differences \(d\) = (first − second). \(H_0: \mu_d = 0\).
\[t = \frac{\bar x_d - 0}{s_d/\sqrt n} \sim t_{n-1}\quad (n = \text{number of pairs})\]</div>
<pre class="rcode">xbar_d &lt;- mean(before - after)
s_d &lt;- sd(before - after)
tst.stat &lt;- (xbar_d - 0) / (s_d / sqrt(n))    # 3.035908
1 - pt(tst.stat, df = n - 1)                  # 0.009477988</pre>
<h3>With <code>t.test()</code> (Lab 12)</h3>
<pre class="rcode">t.test(x = age_sex1, y = age_sex2, alternative = "two.sided", mu = 0, conf.level = 0.9, paired = FALSE)  # Welch
t.test(x = dominant, y = weaker, mu = 0, alternative = "greater", conf.level = 0.99, paired = TRUE)  # paired</pre>
<p>Normality of the differences: <code>qqnorm(diffs); qqline(diffs)</code> (points near the line) and <code>shapiro.test(diffs)</code> (p-value &lt; α → not normal).</p>
<div class="trap"><b>Key errors:</b> HW 13 Q4 (textbooks) asks whether sociology (group 1) is <i>lower</i>, so \(H_a: \mu_1 < \mu_2\); p = 0.00668 &lt; α = 0.01 → <b>reject H₀</b>. The key said "do not reject". HW 13 Q2(b) says "standard normal", but σ's are unknown, so it's Welch's t. <b>Also:</b> switching d = After − Before flips Hₐ from > to < but gives the same p-value.</div>`,
    problems: [
      () => {
        const t = ((74.64 - 111.56) - 0) / Math.sqrt(49.36 ** 2 / 33 + 66.9 ** 2 / 33), nu = welch(49.36, 33, 66.9, 33), p = S.pt(t, nu);
        return {
          title: 'Textbook prices (HW 13 Q4, corrected)',
          text: `<p>Sociology textbooks (group 1): n = 33, \\(\\bar x = 74.64\\), s = 49.36. Math/science textbooks (group 2): n = 33, \\(\\bar x = 111.56\\), s = 66.90. Is the mean price of a sociology textbook <b>lower</b>? α = 0.01.</p>`,
          parts: [
            { label: '(a) Hypotheses', type: 'mc', choices: ['H₀: μ₁ = μ₂ vs Hₐ: μ₁ < μ₂', 'H₀: μ₁ = μ₂ vs Hₐ: μ₁ > μ₂', 'H₀: μ_d = 0 vs Hₐ: μ_d ≠ 0'], answer: 0 },
            { label: '(b) Which test?', type: 'mc', choices: ['Welch two-sample t (independent, σ unknown)', 'Paired t', 'Two-proportion z'], answer: 0 },
            { label: '(c) The test statistic', answer: t },
            { label: '(d) The Welch degrees of freedom ν', answer: nu },
            { label: '(e) The p-value', answer: p },
            decideMC(p, 0.01), concl(p, 0.01, 'the mean price of a sociology textbook is lower than the mean price of a math or science textbook'),
          ],
          solution: String.raw`<ol><li>"Lower" → \(H_a: \mu_1 < \mu_2\).</li><li>Independent random samples, populations assumed normal, σ's unknown → Welch t.</li>
<li>\(t = (74.64 - 111.56)/\sqrt{49.36^2/33 + 66.9^2/33} = ${S.r(t)}\), \(\nu = ${S.r(nu, 2)}\)</li><li>Left tail: <code>pt(tst.stat, df = nu)</code> = ${S.r(p, 6)}</li>
<li>α = 0.01 > ${S.r(p)} → <b>reject H₀</b>. At the 1% level, there is sufficient evidence that sociology textbooks cost less on average. <i>(The posted key wrongly said "do not reject".)</i></li></ol>`,
          r: `tst.stat <- ((74.64 - 111.56) - 0) / sqrt(49.36^2 / 33 + 66.9^2 / 33)\nse1 <- 49.36^2 / 33\nse2 <- 66.9^2 / 33\nnu <- (se1 + se2)^2 / ((se1^2) / (33 - 1) + se2^2 / (33 - 1))\nnu\npt(tst.stat, df = nu)`,
        };
      },
      (rng) => {
        const n1 = rng.int(9, 40), n2 = rng.int(9, 40);
        const m1 = Number((3 + rng() * 5).toFixed(1)), s1 = Number((0.6 + rng() * 1.4).toFixed(2)), s2 = Number((0.6 + rng() * 1.4).toFixed(2));
        const m2 = Number((m1 + rng.pick([-1.2, -0.6, -0.3, 0.2, 0.5, 1.0])).toFixed(1));
        const alt = m1 > m2 ? rng.pick(['>', '≠']) : rng.pick(['<', '≠']);
        const a = rng.pick([0.01, 0.05, 0.1]);
        const t = (m1 - m2) / Math.sqrt(s1 * s1 / n1 + s2 * s2 / n2), nu = welch(s1, n1, s2, n2), p = pT(t, nu, alt);
        const [g1, g2, v] = rng.pick([['girls', 'boys', 'hours of sports per day'], ['men', 'women', 'English courses taken'], ['morning section', 'evening section', 'quiz score'], ['Brand X', 'Brand Y', 'battery hours']]);
        return {
          title: 'Welch two-sample t-test',
          text: `<p>Compare the mean ${v} for ${g1} (group 1) and ${g2} (group 2). Group 1: n = ${n1}, \\(\\bar x = ${m1}\\), s = ${s1}. Group 2: n = ${n2}, \\(\\bar x = ${m2}\\), s = ${s2}. Hₐ: the mean for ${g1} is ${word[alt]} the mean for ${g2}. α = ${a}.</p>`,
          parts: [
            { label: '(a) Hypotheses', type: 'mc', choices: ['>', '<', '≠'].map((s) => `H₀: μ₁ = μ₂ vs Hₐ: μ₁ ${s} μ₂`), answer: ['>', '<', '≠'].indexOf(alt) },
            { label: '(b) The test statistic', answer: t },
            { label: '(c) ν (Welch df)', answer: nu, tol: 0.05 },
            { label: '(d) The p-value', answer: p },
            decideMC(p, a), concl(p, a, `the mean ${v} for ${g1} is ${word[alt]} the mean for ${g2}`),
          ],
          solution: String.raw`<ol><li>\(H_0: \mu_1 = \mu_2\), \(H_a: \mu_1 ${sym[alt]} \mu_2\)</li><li>Independent SRSs; populations roughly normal (or large n); σ's unknown → Welch t.</li>
<li>\(t = (${m1} - ${m2})/\sqrt{${s1}^2/${n1} + ${s2}^2/${n2}} = ${S.r(t)}\); \(\nu = ${S.r(nu, 3)}\)</li><li><code>${rT(alt, 'nu')}</code> = ${S.r(p, 6)}</li>
<li>${p < a ? 'Reject H₀: sufficient evidence' : 'Do not reject H₀: not sufficient evidence'} at the ${a * 100}% level.</li></ol>`,
          r: `tst.stat <- ((${m1} - ${m2}) - 0) / sqrt(${s1}^2 / ${n1} + ${s2}^2 / ${n2})\nse1 <- ${s1}^2 / ${n1}\nse2 <- ${s2}^2 / ${n2}\nnu <- (se1 + se2)^2 / ((se1^2) / (${n1} - 1) + se2^2 / (${n2} - 1))\nnu\n${rT(alt, 'nu')}`,
        };
      },
      (rng) => {
        const [v, f, s, x, y] = rng.pick(PAIRS);
        const d = x.map((xi, i) => xi - y[i]), n = d.length, xd = S.avg(d), sd = S.sd(d);
        const alt = rng.pick([xd > 0 ? '>' : '<', '≠']);
        const a = rng.pick([0.01, 0.05, 0.1]);
        const t = xd / (sd / Math.sqrt(n)), p = pT(t, n - 1, alt);
        return {
          title: `Paired t-test: ${v}`,
          text: `<p>The ${v} was measured twice on the same ${n} subjects. Let d = ${f} − ${s}. Test \\(H_a: \\mu_d ${sym[alt]} 0\\) at α = ${a}.</p><pre class="rcode">${f} &lt;- c(${x.join(', ')})\n${s} &lt;- c(${y.join(', ')})</pre>`,
          parts: [
            { label: '(a) Why a paired test and not Welch?', type: 'mc', choices: ['The two measurements come from the same subjects, so they are not independent', 'The samples are large', 'σ is known'], answer: 0 },
            { label: '(b) \\(\\bar x_d\\)', answer: xd },
            { label: '(c) \\(s_d\\)', answer: sd },
            { label: '(d) The test statistic', answer: t },
            { label: '(e) The p-value', answer: p },
            decideMC(p, a),
          ],
          solution: String.raw`<ol><li>\(H_0: \mu_d = 0\), \(H_a: \mu_d ${sym[alt]} 0\), d = ${f} − ${s}</li><li>The differences come from an approximately normal population (check with <code>qqnorm</code>/<code>shapiro.test</code>).</li>
<li>\(\bar x_d = ${S.r(xd)}\), \(s_d = ${S.r(sd)}\), \(t = ${S.r(xd)}/(${S.r(sd)}/\sqrt{${n}}) = ${S.r(t)}\), df = ${n - 1}</li><li><code>${rT(alt, 'n - 1')}</code> = ${S.r(p, 6)}</li>
<li>${p < a ? 'α > p-value → reject H₀' : 'α ≤ p-value → do not reject H₀'}.</li></ol>`,
          r: `${f} <- c(${x.join(', ')})\n${s} <- c(${y.join(', ')})\nn <- length(${f})\nxbar_d <- mean(${f} - ${s})\ns_d <- sd(${f} - ${s})\ntst.stat <- (xbar_d - 0) / (s_d / sqrt(n))\ntst.stat\n${rT(alt, 'n - 1')}\nt.test(x = ${f}, y = ${s}, mu = 0, alternative = "${alt === '>' ? 'greater' : alt === '<' ? 'less' : 'two.sided'}", paired = TRUE)`,
        };
      },
    ],
  });
})();
