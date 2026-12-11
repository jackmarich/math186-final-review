// Section 9 — One-proportion and two-proportion z tests — lecture brides/seat belts, HW 13 Q1 & Q5, Lab 12
(function () {
  const { pZ, rZ, sym, decideMC, concl } = window.HT;
  const word = { '>': 'greater than', '<': 'less than', '≠': 'different from' };
  const altR = (a) => (a === '>' ? 'greater' : a === '<' ? 'less' : 'two.sided');
  const ONE = [
    ['first-time brides who are younger than their grooms', 0.5], ['adults who prefer working from home', 0.4], ['students who drink coffee daily', 0.6],
    ['voters who support the measure', 0.5], ['customers who return within a month', 0.25], ['phones that charge fully in 30 min', 0.7],
  ];
  const TWO = [
    ['use wearable fitness devices', 'people aged 21–30', 'people aged 31–40'], ['wear a helmet', 'riders in the Northeast', 'riders in the Southeast'],
    ['do not wear seat belts', 'men', 'women'], ['work from home', 'men', 'women'], ['passed the exam', 'section A', 'section B'],
  ];
  TOPICS.push({
    id: 'ht-prop', num: 9, group: 'Hypothesis Testing',
    title: 'Tests for Proportions', hw: 'HW 13 Q1 & Q5 · Lab 12 · lecture: brides, seat belts',
    lesson: String.raw`
<h3>One proportion</h3>
<div class="keybox">\(H_0: p = p_0\). Conditions: n independent success/failure trials with the same p; \(np_0 \ge 10\) and \(n(1-p_0) \ge 10\) (use \(p_0\), not \(\hat p\)).
\[z = \frac{\hat p - p_0}{\sqrt{p_0(1-p_0)/n}} \sim N(0,1)\]</div>
<h3>Two proportions</h3>
<div class="keybox">\(H_0: p_A = p_B\). Two independent SRSs, each with at least 10 successes and 10 failures.
\[z = \frac{(\hat p_A - \hat p_B) - 0}{\sqrt{p_c(1-p_c)\left(\frac1{n_A} + \frac1{n_B}\right)}}, \qquad p_c = \frac{x_A + x_B}{n_A + n_B}\ \text{(pooled)}\]</div>
<pre class="rcode">phat_A &lt;- 379 / 973
phat_B &lt;- 404 / 1304
pC &lt;- (379 + 404) / (973 + 1304)
tst.stat &lt;- (phat_A - phat_B) / sqrt(pC * (1 - pC) * (1 / 973 + 1 / 1304))   # 3.960813
1 - pnorm(tst.stat)                                                          # 3.73e-05</pre>
<h3><code>prop.test()</code> (Lab 12)</h3>
<pre class="rcode">prop.test(x = 53, n = 100, p = 0.5, alternative = "two.sided", conf.level = 0.99, correct = FALSE)
prop.test(x = c(7622, 7439), n = c(113231, 104873), alternative = "two.sided", correct = FALSE)</pre>
<p>R reports <b>X-squared</b> instead of z: \(\chi^2_1 = Z^2\), so <code>tst.stat^2</code> equals X-squared and <b>the p-value is the same</b>. Always set <code>correct = FALSE</code>. For two samples you don't give <code>p</code>.</p>
<div class="trap"><b>Traps:</b> (1) The one-sample SE uses \(p_0\), but the CI uses \(\hat p\). (2) Two-sample: use the pooled \(p_c\) in the SE. (3) Define A and B; the direction of Hₐ depends on which is which ("women less than men" with A = men is \(p_A > p_B\)).</div>`,
    problems: [
      () => {
        const z = (0.53 - 0.5) / Math.sqrt(0.25 / 100), p = 2 * (1 - S.pnorm(Math.abs(z)));
        return {
          title: 'Brides (lecture)',
          text: `<p>In a sample of 100 first-time brides, 53 were younger than their grooms. Test whether the percentage differs from 50% at α = 0.01.</p>`,
          parts: [
            { label: '(a) Hypotheses', type: 'mc', choices: ['H₀: p = 0.5 vs Hₐ: p ≠ 0.5', 'H₀: p = 0.53 vs Hₐ: p ≠ 0.53', 'H₀: p = 0.5 vs Hₐ: p > 0.5'], answer: 0 },
            { label: '(b) \\(np_0\\) (check the condition)', answer: 50, tol: 0 },
            { label: '(c) The test statistic z', answer: z },
            { label: '(d) The p-value', answer: p },
            { label: '(e) <code>prop.test</code> reports X-squared =', answer: z * z },
            decideMC(p, 0.01), concl(p, 0.01, 'the percentage of first-time brides younger than their grooms is different from 50%'),
          ],
          solution: String.raw`<ol><li>\(H_0: p = 0.5\), \(H_a: p \ne 0.5\)</li><li>\(np_0 = 50 \ge 10\), \(n(1-p_0) = 50 \ge 10\) ✓</li>
<li>\(z = (0.53 - 0.5)/\sqrt{0.5(0.5)/100} = 0.6\)</li><li><code>2 * (1 - pnorm(abs(tst.stat)))</code> = ${S.r(p)}; X-squared = \(0.6^2 = 0.36\), same p-value.</li>
<li>α = 0.01 < p-value → do not reject H₀. At the 1% level of significance, the sample data do not show sufficient evidence that the percentage is different from 50%.</li></ol>`,
          r: `tst.stat <- (.53 - .50) / sqrt(0.5 * 0.5 / 100)\ntst.stat\n2 * (1 - pnorm(abs(tst.stat)))\nprop.test(x = 53, n = 100, alternative = "two.sided", conf.level = 0.99, correct = F)`,
        };
      },
      (rng) => {
        const [what, p0] = rng.pick(ONE);
        const alt = rng.pick(['>', '<', '≠']);
        const n = rng.pick([100, 150, 200, 250, 400]);
        const a = rng.pick([0.01, 0.05, 0.1]);
        const se = Math.sqrt(p0 * (1 - p0) / n);
        const sh = rng.pick([0.4, 1.1, 1.8, 2.5, 3.1]) * (alt === '<' ? -1 : alt === '>' ? 1 : rng.pick([-1, 1]));
        const x = Math.round(n * (p0 + sh * se));
        const ph = x / n, z = (ph - p0) / se, p = pZ(z, alt);
        return {
          title: 'One-proportion z-test',
          text: `<p>Is the proportion of ${what} ${word[alt]} ${p0}? In a random sample of ${n}, ${x} were. α = ${a}.</p>`,
          parts: [
            { label: '(a) Hypotheses', type: 'mc', choices: ['>', '<', '≠'].map((s) => `H₀: p = ${p0} vs Hₐ: p ${s} ${p0}`), answer: ['>', '<', '≠'].indexOf(alt) },
            { label: '(b) \\(\\hat p\\)', answer: ph },
            { label: '(c) The test statistic', answer: z },
            { label: '(d) The p-value', answer: p },
            decideMC(p, a), concl(p, a, `the proportion of ${what} is ${word[alt]} ${p0}`),
          ],
          solution: String.raw`<ol><li>\(H_0: p = ${p0}\), \(H_a: p ${sym[alt]} ${p0}\)</li><li>\(np_0 = ${S.r(n * p0)}\), \(n(1-p_0) = ${S.r(n * (1 - p0))}\), both ≥ 10 ✓</li>
<li>\(\hat p = ${x}/${n} = ${S.r(ph)}\); \(z = (${S.r(ph)} - ${p0})/\sqrt{${p0}(1-${p0})/${n}} = ${S.r(z)}\)</li><li><code>${rZ(alt)}</code> = ${S.r(p, 6)}</li>
<li>${p < a ? 'α > p-value → reject H₀. There is sufficient evidence' : 'α ≤ p-value → do not reject H₀. There is not sufficient evidence'} at the ${a * 100}% level that the proportion of ${what} is ${word[alt]} ${p0}.</li></ol>`,
          r: `tst.stat <- (${x}/${n} - ${p0}) / sqrt(${p0} * (1 - ${p0}) / ${n})\ntst.stat\n${rZ(alt)}\nprop.test(x = ${x}, n = ${n}, p = ${p0}, alternative = "${altR(alt)}", correct = FALSE)`,
        };
      },
      (rng) => {
        const [what, A, B] = rng.pick(TWO);
        const nA = rng.int(300, 1500), nB = rng.int(300, 1500);
        const pb = 0.1 + rng() * 0.5, d = rng.pick([0, 0.02, 0.04, 0.07]) * rng.pick([1, -1]);
        const xA = Math.round(nA * (pb + d)), xB = Math.round(nB * pb);
        const alt = d > 0 ? rng.pick(['>', '≠']) : d < 0 ? rng.pick(['<', '≠']) : rng.pick(['>', '<', '≠']);
        const a = rng.pick([0.01, 0.05]);
        const pA = xA / nA, pB = xB / nB, pc = (xA + xB) / (nA + nB);
        const z = (pA - pB) / Math.sqrt(pc * (1 - pc) * (1 / nA + 1 / nB)), p = pZ(z, alt);
        return {
          title: 'Two-proportion z-test',
          text: `<p>Let A = ${A} and B = ${B}. Is the proportion of ${A} who ${what} ${word[alt]} that of ${B}? Samples: ${xA} of ${nA} (A) and ${xB} of ${nB} (B). α = ${a}.</p>`,
          parts: [
            { label: '(a) Hypotheses', type: 'mc', choices: ['>', '<', '≠'].map((s) => `H₀: p_A = p_B vs Hₐ: p_A ${s} p_B`), answer: ['>', '<', '≠'].indexOf(alt) },
            { label: '(b) The pooled proportion \\(p_c\\)', answer: pc },
            { label: '(c) The test statistic', answer: z },
            { label: '(d) The p-value', answer: p },
            decideMC(p, a), concl(p, a, `the proportion of ${A} who ${what} is ${word[alt]} the proportion of ${B} who ${what}`),
          ],
          solution: String.raw`<ol><li>\(H_0: p_A = p_B\), \(H_a: p_A ${sym[alt]} p_B\)</li><li>Independent SRSs; successes/failures ${xA}/${nA - xA} and ${xB}/${nB - xB}, all ≥ 10 ✓</li>
<li>\(\hat p_A = ${S.r(pA)}\), \(\hat p_B = ${S.r(pB)}\), \(p_c = (${xA}+${xB})/(${nA}+${nB}) = ${S.r(pc)}\); \(z = ${S.r(z)}\)</li><li><code>${rZ(alt)}</code> = ${S.r(p, 6)}</li>
<li>${p < a ? 'Reject H₀ (α > p-value): sufficient evidence' : 'Do not reject H₀ (α ≤ p-value): not sufficient evidence'} at the ${a * 100}% level.</li></ol>`,
          r: `phat_A <- ${xA} / ${nA}\nphat_B <- ${xB} / ${nB}\npC <- (${xA} + ${xB}) / (${nA} + ${nB})\ntst.stat <- (phat_A - phat_B) / sqrt(pC * (1 - pC) * (1 / ${nA} + 1 / ${nB}))\ntst.stat\n${rZ(alt)}\nprop.test(x = c(${xA}, ${xB}), n = c(${nA}, ${nB}), alternative = "${altR(alt)}", correct = FALSE)`,
        };
      },
    ],
  });
})();
