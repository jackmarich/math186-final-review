// Section 2 — Sampling distribution of the sample proportion — HW 10 Q4, lecture doctors example
(function () {
  const SC = [
    ['adults who favor a new charter school', 0.49], ['doctors involved in a malpractice lawsuit', 0.35],
    ['students who own a car', 0.42], ['voters who support a ballot measure', 0.55], ['customers who use the mobile app', 0.3],
    ['households with a pet dog', 0.38], ['adults who exercise daily', 0.24], ['emails that are spam', 0.45],
  ];
  const se = (p, n) => Math.sqrt(p * (1 - p) / n);
  TOPICS.push({
    id: 'clt-prop', num: 2, group: 'Central Limit Theorem',
    title: 'Sampling Distribution of p̂', hw: 'HW 10 Q4 · lecture: malpractice example',
    lesson: String.raw`
<p>Code each person as \(X_i = 1\) (success) or \(0\), so \(X_i \sim \text{Bern}(p)\). Then the sample proportion is just the sample mean in disguise: \(\hat p = \bar X\). So the CLT applies.</p>
<div class="keybox">\[\hat p \sim N\!\left(p,\ \sqrt{\frac{p(1-p)}{n}}\right)\]
<b>Conditions</b> (expected successes and failures at least 10): \(np \ge 10\) and \(n(1-p) \ge 10\). In this unit you use the <b>population</b> \(p\).</div>
<p>z-score: \(z = \dfrac{\hat p - p}{\sqrt{p(1-p)/n}}\). By the empirical rule, being more than 3 standard errors away happens less than 0.3% of the time.</p>
<div class="example"><b>Worked example (HW 10 Q4).</b> 49% of the population favor a charter school. SRS of 500. Find \(P(\hat p < 0.33)\) and \(P(\hat p \ge 0.5)\).
<details class="ex"><summary>Show solution</summary>
<p>Check: \(np = 500(0.49) = 245 \ge 10\), \(n(1-p) = 255 \ge 10\). So \(\hat p \sim N(0.49, \sqrt{0.49(0.51)/500})\).</p>
<pre class="rcode">pnorm(q = 0.33, mean = 0.49, sd = sqrt(0.49 * (1 - 0.49) / 500))       # 4.13e-13, essentially 0
(0.33 - 0.49) / sqrt(0.49 * (1 - 0.49) / 500)                          # z = -7.16
1 - pnorm(q = 0.5, mean = 0.49, sd = sqrt(0.49 * (1 - 0.49) / 500))   # 0.3273</pre>
<p>A z-score of −7.16 means 0.33 is about 7 standard errors <i>below</i> 0.49: extremely unlikely by the empirical rule.</p></details></div>
<div class="trap"><b>Traps:</b> (1) The SD of \(\hat p\) uses \(p(1-p)/n\) <b>inside</b> the square root. (2) Don't forget the conditions: they are often worth points. (3) "At least 50%" and "more than 50%" give the same normal probability (continuous), so both are <code>1 - pnorm(0.5, …)</code>.</div>`,
    problems: [
      () => {
        const p = 0.35, n = 300, s = se(p, n);
        return {
          title: 'Malpractice lawsuits (lecture)',
          text: String.raw`<p>35% of doctors have been involved in at least one malpractice lawsuit. An insurance company takes an SRS of 300 doctors. \(\hat p\) = proportion of the sample with a lawsuit.</p>`,
          parts: [
            { label: '(a) Expected number of successes, \\(np\\)', answer: 105, tol: 0 },
            { label: '(b) Expected number of failures, \\(n(1-p)\\)', answer: 195, tol: 0 },
            { label: '(c) Is the normal approximation OK?', type: 'mc', choices: ['Yes: both are at least 10', 'No: n must be at least 1000', 'No: p must be 0.5'], answer: 0 },
            { label: '(d) The standard deviation of \\(\\hat p\\)', answer: s },
            { label: '(e) \\(P(\\hat p > 0.40)\\)', answer: 1 - S.pnorm(0.4, p, s) },
            { label: '(f) \\(P(0.30 < \\hat p < 0.40)\\)', answer: S.pnorm(0.4, p, s) - S.pnorm(0.3, p, s) },
          ],
          solution: String.raw`<ul>
<li>(a)–(c) \(np = 105 \ge 10\) and \(n(1-p) = 195 \ge 10\), so by the CLT \(\hat p \sim N(0.35, \sqrt{0.35(0.65)/300})\).</li>
<li>(d) \(\sqrt{0.35 \cdot 0.65 / 300} = ${S.r(s)}\)</li>
<li>(e) <code>1 - pnorm(q = 0.4, mean = 0.35, sd = sqrt(0.35 * 0.65 / 300))</code> = ${S.r(1 - S.pnorm(0.4, p, s))}</li>
<li>(f) <code>pnorm(0.4, …) - pnorm(0.3, …)</code> = ${S.r(S.pnorm(0.4, p, s) - S.pnorm(0.3, p, s))}</li></ul>`,
          r: `300 * 0.35\n300 * (1 - 0.35)\nsqrt(0.35 * (1 - 0.35) / 300)\n1 - pnorm(q = 0.4, mean = 0.35, sd = sqrt(0.35 * (1 - 0.35) / 300))\npnorm(q = 0.4, mean = 0.35, sd = sqrt(0.35 * (1 - 0.35) / 300)) -\n  pnorm(q = 0.3, mean = 0.35, sd = sqrt(0.35 * (1 - 0.35) / 300))`,
        };
      },
      (rng) => {
        const [what, p] = rng.pick(SC);
        const n = rng.pick([80, 100, 150, 200, 250, 400, 500]);
        const s = se(p, n);
        const r2 = (x) => Math.round(x * 100) / 100;
        const hi = r2(p + s * rng.int(6, 20) / 10), lo = r2(p - s * rng.int(6, 25) / 10);
        const pct = Math.round(p * 100);
        const args = `mean = ${p}, sd = sqrt(${p} * (1 - ${p}) / ${n})`;
        return {
          title: 'Sample proportion',
          text: `<p>${pct}% of ${what}. A simple random sample of ${n} is taken.</p>`,
          parts: [
            { label: '(a) \\(\\min(np,\\ n(1-p))\\): the smaller of the expected successes and failures', answer: Math.min(n * p, n * (1 - p)) },
            { label: '(b) The standard deviation (standard error) of \\(\\hat p\\)', answer: s },
            { label: `(c) \\(P(\\hat p < ${lo})\\)`, answer: S.pnorm(lo, p, s) },
            { label: `(d) \\(P(\\hat p \\ge ${hi})\\)`, answer: 1 - S.pnorm(hi, p, s) },
            { label: `(e) The z-score of \\(\\hat p = ${lo}\\)`, answer: (lo - p) / s },
          ],
          solution: String.raw`<p>\(np = ${S.r(n * p)}\), \(n(1-p) = ${S.r(n * (1 - p))}\): both \(\ge 10\), so \(\hat p \sim N(${p}, \sqrt{${p}(1-${p})/${n}})\).</p><ul>
<li>(b) \(\sqrt{${p}(${S.r(1 - p)})/${n}} = ${S.r(s)}\)</li>
<li>(c) <code>pnorm(q = ${lo}, ${args})</code> = ${S.r(S.pnorm(lo, p, s))}</li>
<li>(d) <code>1 - pnorm(q = ${hi}, ${args})</code> = ${S.r(1 - S.pnorm(hi, p, s))}</li>
<li>(e) \((${lo} - ${p})/${S.r(s)} = ${S.r((lo - p) / s)}\)</li></ul>`,
          r: `${n} * ${p}; ${n} * (1 - ${p})\nsqrt(${p} * (1 - ${p}) / ${n})\npnorm(q = ${lo}, ${args})\n1 - pnorm(q = ${hi}, ${args})\n(${lo} - ${p}) / sqrt(${p} * (1 - ${p}) / ${n})`,
        };
      },
      (rng) => {
        const p = rng.pick([0.02, 0.05, 0.08, 0.1]), n = rng.pick([40, 50, 60, 80]);
        const p2 = rng.pick([0.3, 0.4, 0.5]), n2 = rng.pick([100, 200, 400]);
        const zf = rng.pick([-4.2, -3.6, 3.4, 5.1]);
        return {
          title: 'Conditions and reasoning',
          text: `<p>Answer each part.</p>`,
          parts: [
            { label: `(a) p = ${p}, n = ${n}. Expected number of successes`, answer: n * p },
            { label: '(b) So is the normal approximation for \\(\\hat p\\) appropriate?', type: 'mc', choices: ['No: np < 10', 'Yes: n ≥ 30', 'Yes: the CLT always works'], answer: n * p >= 10 ? 1 : 0 },
            { label: `(c) p = ${p2}, n = ${n2}. Smallest n that keeps the same standard error if p stayed at ${p2} but we wanted the SE cut in half`, answer: 4 * n2, tol: 0 },
            { label: `(d) A sample proportion has z = ${zf}. Is it unusual?`, type: 'mc', choices: ['Yes: more than 3 standard errors from p is very rare', 'No'], answer: 0 },
            { label: '(e) Why is \\(\\hat p\\) "the sample mean in disguise"?', type: 'mc', choices: ['Each X_i is 0 or 1, so their average is the proportion of 1s', 'Because p̂ always equals μ', 'Because n is large'], answer: 0 },
          ],
          solution: String.raw`<ul>
<li>(a)–(b) \(np = ${S.r(n * p)}\) &lt; 10, so the condition fails and the normal approximation is not appropriate.</li>
<li>(c) SE \(\propto 1/\sqrt n\): halving it needs 4 times the sample size, \(4 \times ${n2} = ${4 * n2}\).</li>
<li>(d) Yes: |z| > 3, and about 99.7% of values are within 3 SDs.</li>
<li>(e) \(\hat p = (X_1 + \dots + X_n)/n = \bar X\) with \(X_i \in \{0, 1\}\).</li></ul>`,
          r: `${n} * ${p}\nsqrt(${p2} * (1 - ${p2}) / ${n2}) / sqrt(${p2} * (1 - ${p2}) / ${4 * n2})`,
        };
      },
    ],
  });
})();
