// Section 8 — The five steps; one-sample z and t tests for μ — HW 12 Q2, lecture Jeffrey/Marco/test-score/repayment
(function () {
  const tailOf = (alt) => (alt === '>' ? 'right' : alt === '<' ? 'left' : 'two');
  const pZ = (z, alt) => (alt === '>' ? 1 - S.pnorm(z) : alt === '<' ? S.pnorm(z) : 2 * (1 - S.pnorm(Math.abs(z))));
  const pT = (t, df, alt) => (alt === '>' ? 1 - S.pt(t, df) : alt === '<' ? S.pt(t, df) : 2 * (1 - S.pt(Math.abs(t), df)));
  const rZ = (alt, v = 'tst.stat') => (alt === '>' ? `1 - pnorm(q = ${v})` : alt === '<' ? `pnorm(q = ${v})` : `2 * (1 - pnorm(q = abs(${v})))`);
  const rT = (alt, df, v = 'tst.stat') => (alt === '>' ? `1 - pt(${v}, df = ${df})` : alt === '<' ? `pt(${v}, df = ${df})` : `2 * (1 - pt(abs(${v}), df = ${df}))`);
  const sym = { '>': '>', '<': '<', '≠': '\\neq' };
  window.HT = { pZ, pT, rZ, rT, sym, tailOf };
  const word = { '>': 'greater than', '<': 'less than', '≠': 'different from' };
  const SC = [
    ['mean battery life of a new phone', 'hours', 12, 1.5], ['mean commute time in the city', 'minutes', 30, 8], ['mean amount of soda in a bottle', 'mL', 500, 6],
    ['mean weekly study time of students', 'hours', 15, 5], ['mean wait time at the clinic', 'minutes', 20, 7], ['mean weight of a cereal box', 'grams', 368, 9],
  ];
  const decideMC = (p, a) => ({ label: 'Step 5: Decision', type: 'mc', choices: [`Reject H₀ because α > p-value`, `Do not reject H₀ because α ≤ p-value`], answer: p < a ? 0 : 1 });
  const concl = (p, a, Ha) => ({
    label: 'Step 5: Conclusion in context', type: 'mc',
    choices: [`At the ${a * 100}% level of significance, from the sample data, there is sufficient evidence to conclude that ${Ha}.`,
      `At the ${a * 100}% level of significance, from the sample data, there is not sufficient evidence to conclude that ${Ha}.`,
      `At the ${a * 100}% level of significance, we accept H₀: the sample proves the null hypothesis is true.`],
    answer: p < a ? 0 : 1,
  });
  window.HT.decideMC = decideMC; window.HT.concl = concl;
  TOPICS.push({
    id: 'ht-mean', num: 8, group: 'Hypothesis Testing',
    title: 'The Five Steps: Tests for μ', hw: 'HW 12 Q2 · lecture: goggles, football, test scores, loans',
    lesson: String.raw`
<div class="keybox"><b>The five steps</b> (write <b>all</b> of them; a bare conclusion loses points):
<ol style="margin:6px 0 0"><li><b>Formulate Hypotheses</b>: \(H_0: \mu = \mu_0\) vs \(H_a: \mu > \mu_0\), \(\mu < \mu_0\), or \(\mu \ne \mu_0\).</li>
<li><b>Check Assumptions</b>: independent, random observations; population approximately normal or n large (n ≥ 40) for the CLT; σ known (z) or unknown (t).</li>
<li><b>Compute Observed Test Statistic</b>: formula, numbers, value.</li>
<li><b>Compute P-Value</b>: the tail comes from \(H_a\).</li>
<li><b>Reach Conclusion</b>: "Since α > p-value, reject H₀" (or "α ≤ p-value, do not reject H₀"), then: <i>"At the 5% level of significance, from the sample data, there is (not) sufficient evidence to conclude that [Hₐ in context]."</i></li></ol></div>
<p>\(H_0\) is the status quo and is written with "=". \(H_a\) never has an equal sign; it's what the researcher wants to show.</p>
${UI.table([['Test', 'Statistic', 'Distribution'], ['σ known', '\\(z = \\dfrac{\\bar x - \\mu_0}{\\sigma/\\sqrt n}\\)', '\\(N(0,1)\\)'], ['σ unknown', '\\(t = \\dfrac{\\bar x - \\mu_0}{s/\\sqrt n}\\)', '\\(t_{n-1}\\)']])}
${UI.table([['Hₐ', 'p-value', 'R (z)', 'R (t)'], ['>', 'P(Z ≥ z)', '<code>1 - pnorm(z)</code>', '<code>1 - pt(t, df = n - 1)</code>'], ['<', 'P(Z ≤ z)', '<code>pnorm(z)</code>', '<code>pt(t, df = n - 1)</code>'], ['≠', '2·P(Z ≥ |z|)', '<code>2 * (1 - pnorm(abs(z)))</code>', '<code>2 * (1 - pt(abs(t), df = n - 1))</code>']])}
<p>The <b>p-value</b> is the probability, if H₀ is true, of a result as extreme or more extreme than ours. Small p-value → the result is unlikely under H₀ → evidence against H₀. α (0.10, 0.05, 0.01) is chosen <b>before</b> the test.</p>
<div class="example"><b>Worked example (lecture).</b> Jeffrey's 25-yard freestyle averages 16.43 s (σ = 0.8). With new goggles, 15 swims average 16.00 s. Is he faster? α = 0.05.
<details class="ex"><summary>Show solution</summary>
<ol><li>\(H_0: \mu = 16.43\), \(H_a: \mu < 16.43\)</li>
<li>Swim times are normal; observations independent; σ = 0.8 known → z.</li>
<li><pre class="rcode">tst.stat &lt;- (16 - 16.43) / (0.8 / sqrt(15))   # -2.081729</pre></li>
<li><pre class="rcode">pnorm(q = tst.stat)                            # 0.01868364</pre></li>
<li>Since α = 0.05 > 0.0187, reject H₀. At the 5% level of significance, from the sample data, there is sufficient evidence to conclude that Jeffrey's mean time is less than 16.43 seconds: he swims faster with the new goggles.</li></ol></details></div>
<div class="trap"><b>Key error: HW 12 Q2 (tires).</b> The claim "averages <b>at least</b> 50,000 miles" goes in H₀, and we test whether the data contradict it, so \(H_a: \mu < 50000\). With z = −2.315, the p-value is <code>pnorm(-2.315)</code> = <b>0.0103 &lt; 0.05 → reject H₀</b>. The posted key used the wrong tail (0.9897). Also: never "accept H₀"; the conclusion is always about evidence for Hₐ. Use μ₀ (not x̄) in the formula.</div>`,
    problems: [
      () => {
        const z = (46500 - 50000) / (8000 / Math.sqrt(28)), p = S.pnorm(z);
        return {
          title: 'Tire lifespan (HW 12 Q2, corrected)',
          text: `<p>A tire company claims its deluxe tire averages <b>at least</b> 50,000 miles. σ = 8,000 is known and lifespans are normal. A test of 28 tires gives \\(\\bar x = 46{,}500\\) and \\(s = 9{,}800\\). At α = 0.05, are the data highly inconsistent with the claim?</p>`,
          parts: [
            { label: '(a) Step 1: the hypotheses', type: 'mc', choices: ['H₀: μ = 50000 vs Hₐ: μ < 50000', 'H₀: μ = 50000 vs Hₐ: μ > 50000', 'H₀: μ < 50000 vs Hₐ: μ = 50000', 'H₀: x̄ = 46500 vs Hₐ: x̄ ≠ 46500'], answer: 0 },
            { label: '(b) Step 2: which distribution?', type: 'mc', choices: ['Standard normal: population normal and σ known', 't with 27 df: we have s', 'Binomial'], answer: 0 },
            { label: '(c) Step 3: the test statistic', answer: z },
            { label: '(d) Step 4: the p-value', answer: p },
            decideMC(p, 0.05), concl(p, 0.05, 'the mean lifespan of the deluxe tire is less than 50,000 miles'),
          ],
          solution: String.raw`<ol><li>"At least 50,000" is the claim (H₀). Data inconsistent with it would show a lower mean: \(H_a: \mu < 50000\).</li>
<li>Normal population, σ = 8000 known → z. (s = 9,800 is a distractor.)</li>
<li>\(z = (46500 - 50000)/(8000/\sqrt{28}) = ${S.r(z)}\)</li>
<li>Left tail: <code>pnorm(q = tst.stat1)</code> = ${S.r(p)}</li>
<li>Since α = 0.05 > ${S.r(p)}, reject H₀. At the 5% level of significance, there is sufficient evidence that the mean lifespan is less than 50,000 miles: the data are inconsistent with the claim. <i>(The posted key's 0.9897 is the wrong tail.)</i></li></ol>`,
          r: `tst.stat1 <- (46500 - 50000) / (8000 / sqrt(28))\ntst.stat1\npnorm(q = tst.stat1)`,
        };
      },
      (rng) => {
        const [what, unit, mu0, sig] = rng.pick(SC);
        const alt = rng.pick(['>', '<', '≠']);
        const n = rng.pick([15, 20, 25, 36, 40, 50]);
        const a = rng.pick([0.01, 0.05, 0.1]);
        const shift = rng.pick([0.5, 1, 1.6, 2.2, 2.9]) * (alt === '<' ? -1 : alt === '>' ? 1 : rng.pick([-1, 1]));
        const xbar = Number((mu0 + shift * sig / Math.sqrt(n)).toFixed(2));
        const z = (xbar - mu0) / (sig / Math.sqrt(n)), p = pZ(z, alt);
        const choices = ['>', '<', '≠'].map((s) => `H₀: μ = ${mu0} vs Hₐ: μ ${s} ${mu0}`);
        const claim = alt === '>' ? `is greater than ${mu0}` : alt === '<' ? `is less than ${mu0}` : `differs from ${mu0}`;
        return {
          title: `z-test: ${what}`,
          text: `<p>A researcher wants to know whether the ${what} ${claim} ${unit}. σ = ${sig} ${unit} is known and the population is normal. A random sample of ${n} gives \\(\\bar x = ${xbar}\\). Use α = ${a}.</p>`,
          parts: [
            { label: '(a) Hypotheses', type: 'mc', choices, answer: ['>', '<', '≠'].indexOf(alt) },
            { label: '(b) The test statistic', answer: z },
            { label: '(c) The p-value', answer: p },
            decideMC(p, a), concl(p, a, `the ${what} is ${word[alt]} ${mu0} ${unit}`),
          ],
          solution: String.raw`<ol><li>\(H_0: \mu = ${mu0}\), \(H_a: \mu ${sym[alt]} ${mu0}\)</li><li>Independent random sample, normal population, σ known → z.</li>
<li>\(z = (${xbar} - ${mu0})/(${sig}/\sqrt{${n}}) = ${S.r(z)}\)</li><li><code>${rZ(alt)}</code> = ${S.r(p, 6)}</li>
<li>${p < a ? `Since α = ${a} > p-value, reject H₀. At the ${a * 100}% level of significance, from the sample data, there is sufficient evidence to conclude that the ${what} is ${word[alt]} ${mu0} ${unit}.` : `Since α = ${a} ≤ p-value, do not reject H₀. At the ${a * 100}% level of significance, from the sample data, there is not sufficient evidence to conclude that the ${what} is ${word[alt]} ${mu0} ${unit}.`}</li></ol>`,
          r: `tst.stat <- (${xbar} - ${mu0}) / (${sig} / sqrt(${n}))\ntst.stat\n${rZ(alt)}`,
        };
      },
      (rng) => {
        const base = rng.pick([[65, [65, 65, 70, 67, 66, 63, 63, 68, 72, 71], 'mean test score', 'points'], [8, [8.4, 7.9, 9.1, 8.8, 7.6, 8.9, 9.3, 8.2, 8.7, 9.0, 8.1, 8.5], 'mean sleep', 'hours'], [500, [498, 503, 495, 499, 497, 501, 494, 496, 500, 493], 'mean fill volume', 'mL'], [30, [34, 29, 38, 31, 27, 36, 33, 35, 30, 32, 37, 28], 'mean wait time', 'minutes']]);
        const [mu0, dat, what, unit] = base;
        const n = dat.length, xbar = S.avg(dat), s = S.sd(dat);
        const alt = xbar > mu0 ? rng.pick(['>', '≠']) : rng.pick(['<', '≠']);
        const a = rng.pick([0.01, 0.05, 0.1]);
        const t = (xbar - mu0) / (s / Math.sqrt(n)), p = pT(t, n - 1, alt);
        return {
          title: `t-test from data: ${what}`,
          text: `<p>Is the ${what} ${word[alt]} ${mu0} ${unit}? The population is approximately normal and σ is unknown. α = ${a}.</p><pre class="rcode">dat &lt;- c(${dat.join(', ')})\nn &lt;- length(dat)\nxbar &lt;- mean(dat)\ns &lt;- sd(dat)\ntst.stat &lt;- (xbar - ${mu0}) / (s / sqrt(n))</pre>`,
          parts: [
            { label: '(a) Degrees of freedom', answer: n - 1, tol: 0 },
            { label: '(b) <code>tst.stat</code>', answer: t },
            { label: '(c) The p-value', answer: p },
            decideMC(p, a), concl(p, a, `the ${what} is ${word[alt]} ${mu0} ${unit}`),
          ],
          solution: String.raw`<ol><li>\(H_0: \mu = ${mu0}\), \(H_a: \mu ${sym[alt]} ${mu0}\)</li><li>Random, independent; population approximately normal; σ unknown → t with df = ${n - 1}.</li>
<li>\(\bar x = ${S.r(xbar)}\), \(s = ${S.r(s)}\), \(t = ${S.r(t)}\)</li><li><code>${rT(alt, 'n - 1')}</code> = ${S.r(p, 6)}</li>
<li>${p < a ? 'α > p-value → reject H₀: there is sufficient evidence' : 'α ≤ p-value → do not reject H₀: there is not sufficient evidence'} (at the ${a * 100}% level) that the ${what} is ${word[alt]} ${mu0} ${unit}.</li></ol>
<p>Check with R: <code>t.test(x = dat, mu = ${mu0}, alternative = "${alt === '>' ? 'greater' : alt === '<' ? 'less' : 'two.sided'}")</code></p>`,
          r: `dat <- c(${dat.join(', ')})\nn <- length(dat)\nxbar <- mean(dat)\ns <- sd(dat)\ntst.stat <- (xbar - ${mu0}) / (s / sqrt(n))\ntst.stat\n${rT(alt, 'n - 1')}\nt.test(x = dat, mu = ${mu0}, alternative = "${alt === '>' ? 'greater' : alt === '<' ? 'less' : 'two.sided'}")`,
        };
      },
    ],
  });
})();
