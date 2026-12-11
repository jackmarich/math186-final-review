// Section 4 — z-interval for μ (σ known) and sample size — HW 11 Q1–Q2, lecture exam-score / SAR / Foothill examples
(function () {
  const LV = [[90, 0.1], [95, 0.05], [98, 0.02], [99, 0.01]];
  const SC = [
    ['time to complete tax forms', 'hours', 23.6, 7, 100], ['exam score for this cohort', 'points', 68, 3, 36],
    ['SAR of cell-phone models', 'W/kg', 1.02, 0.337, 30], ['commute time', 'minutes', 31.4, 9, 64],
    ['daily coffee spending', 'dollars', 4.8, 1.6, 50], ['battery life', 'hours', 11.3, 1.2, 40],
  ];
  const cv = (a) => S.qnorm(1 - a / 2);
  TOPICS.push({
    id: 'ci-z', num: 4, group: 'Confidence Intervals',
    title: 'z-Interval for μ & Sample Size', hw: 'HW 11 Q1–Q2 · lecture: exam scores, SAR, Foothill ages',
    lesson: String.raw`
<p>A <b>point estimate</b> (like \(\bar x\) or \(\hat p\)) is a single value that varies from sample to sample and probably isn't exactly the parameter. So we prefer an <b>interval estimate</b>, a range of plausible values: a <b>confidence interval</b>.</p>
<div class="keybox"><b>z-interval</b> (assume σ is <b>known</b>, and the population is normal or n is large enough for the CLT):
\[\bar X \pm z_{\alpha/2}\,\frac{\sigma}{\sqrt n} \qquad \text{point estimate} \pm \text{margin of error}\]
\(z_{\alpha/2}\) is the \(100(1-\alpha/2)\)th percentile of \(N(0,1)\): <code>qnorm(p = 1 - alpha/2)</code></div>
${UI.table([['Confidence', 'α', 'R', 'z<sub>α/2</sub>'], ['90%', '0.10', '<code>qnorm(p = 1 - 0.1/2)</code>', '1.644854'], ['95%', '0.05', '<code>qnorm(p = 1 - 0.05/2)</code>', '1.959964'], ['98%', '0.02', '<code>qnorm(p = 1 - 0.02/2)</code>', '2.326348'], ['99%', '0.01', '<code>qnorm(p = 1 - 0.01/2)</code>', '2.575829']])}
<h3>The steps (lecture summary)</h3>
<ol><li>Calculate \(\bar x\).</li><li>Find the critical value.</li><li>Calculate the margin of error.</li><li>Construct the interval.</li><li>Interpret in context: "We are 90% confident that the true population mean … lies between L and U."</li></ol>
<div class="example"><b>Worked example (lecture).</b> Exam scores, normal, σ = 3, n = 36, \(\bar x = 68\). 90% CI?
<details class="ex"><summary>Show solution</summary>
<pre class="rcode">crit_val &lt;- qnorm(p = 1 - 0.1/2)   # 1.644854
moe &lt;- crit_val * 3 / sqrt(36)
c(68 - moe, 68 + moe)              # 67.17757 68.82243</pre>
<p>We are 90% confident that the true population mean exam score for this cohort lies between 67.18 and 68.82. Past cohorts averaged 70: 70 is <b>outside</b> the interval, so it's not a reasonable estimate for this cohort.</p></details></div>
<h3>Sample size for a desired margin of error b</h3>
\[n = \frac{z_{\alpha/2}^2\,\sigma^2}{b^2}\quad\text{then always round <b>up</b>.}\]
<pre class="rcode">crit_val &lt;- qnorm(p = 1 - 0.05/2)
crit_val^2 * 15^2 / 2^2      # 216.08 → survey at least 217</pre>
<div class="trap"><b>Traps:</b> (1) Round sample size <b>up</b> even if it's 216.08. (2) 95% → <code>p = 0.975</code>, not 0.95. (3) If the problem gives σ (population SD) use z; if it only gives s, use t (next section). An extra s next to a known σ is a distractor.</div>`,
    problems: [
      () => {
        const c = cv(0.1), moe = c * 7 / Math.sqrt(100);
        return {
          title: 'Tax forms (HW 11 Q2)',
          text: `<p>A random survey of 100 people finds a mean of 23.6 hours to complete tax forms. The population is normal with a known standard deviation of 7 hours.</p>`,
          parts: [
            { label: '(a) Which distribution do we use for the CI?', type: 'mc', choices: ['Normal (z): σ is known and the population is normal', 't: σ is unknown', 'Binomial'], answer: 0 },
            { label: '(b) The critical value for 90% confidence', answer: c },
            { label: '(c) The margin of error', answer: moe },
            { label: '(d) Lower bound of the 90% CI', answer: 23.6 - moe },
            { label: '(e) Upper bound of the 90% CI', answer: 23.6 + moe },
            { label: '(f) To be at least 96% confident with margin of error 1 hour, how many people must be surveyed?', answer: Math.ceil(S.qnorm(0.98) ** 2 * 49), tol: 0 },
          ],
          solution: String.raw`<ul>
<li>(a) σ = 7 is known and the population is normal → z.</li>
<li>(b) <code>qnorm(p = 1 - 0.1/2)</code> = 1.644854</li>
<li>(c) \(1.644854 \times 7/\sqrt{100} = ${S.r(moe)}\)</li>
<li>(d)–(e) [22.4486, 24.7514]. We are 90% confident that the true population mean time to complete the tax forms is between 22.45 and 24.75 hours.</li>
<li>(f) α = 0.04: \(z_{0.02}^2 \cdot 7^2 / 1^2\) = <code>(qnorm(p = 1 - 0.04/2) * 7)^2</code> = 206.68 → round up to <b>207</b>.</li></ul>`,
          r: `xbar <- 23.6\ncrit_val <- qnorm(p = 1 - 0.1/2)\nmoe <- crit_val * 7 / sqrt(100)\nc(xbar - moe, xbar + moe)\n(qnorm(p = 1 - 0.04/2) * 7)^2`,
        };
      },
      (rng) => {
        const [what, unit, xbar0, sd, n] = rng.pick(SC);
        const xbar = Number((xbar0 * (0.9 + rng() * 0.2)).toFixed(2));
        const [lv, a] = rng.pick(LV);
        const c = cv(a), moe = c * sd / Math.sqrt(n);
        const b = Number((sd / rng.pick([2, 3, 4, 5])).toFixed(3));
        const [lv2, a2] = rng.pick(LV);
        const nn = S.qnorm(1 - a2 / 2) ** 2 * sd * sd / (b * b);
        return {
          title: `CI for mean ${what}`,
          text: `<p>A random sample of ${n} gives a mean ${what} of ${xbar} ${unit}. The population standard deviation is known to be ${sd} ${unit}.</p>`,
          parts: [
            { label: `(a) \\(z_{\\alpha/2}\\) for ${lv}% confidence`, answer: c },
            { label: '(b) The margin of error', answer: moe },
            { label: `(c) Lower bound of the ${lv}% CI`, answer: xbar - moe },
            { label: `(d) Upper bound of the ${lv}% CI`, answer: xbar + moe },
            { label: `(e) Sample size needed for a margin of error of ${b} ${unit} at ${lv2}% confidence`, answer: Math.ceil(nn - 1e-9), tol: 0 },
          ],
          solution: String.raw`<ul>
<li>(a) α = ${a}: <code>qnorm(p = 1 - ${a}/2)</code> = ${S.r(c, 6)}</li>
<li>(b) \(${S.r(c, 4)} \times ${sd}/\sqrt{${n}} = ${S.r(moe)}\)</li>
<li>(c)–(d) \(${xbar} \pm ${S.r(moe)}\) = [${S.r(xbar - moe)}, ${S.r(xbar + moe)}]. We are ${lv}% confident that the true population mean ${what} lies between ${S.r(xbar - moe, 2)} and ${S.r(xbar + moe, 2)} ${unit}.</li>
<li>(e) \(z^2\sigma^2/b^2 = ${S.r(nn, 3)}\) → round <b>up</b> to ${Math.ceil(nn - 1e-9)}.</li></ul>`,
          r: `xbar <- ${xbar}\ncrit_val <- qnorm(p = 1 - ${a}/2)\nmoe <- crit_val * ${sd} / sqrt(${n})\nc(xbar - moe, xbar + moe)\nqnorm(p = 1 - ${a2}/2)^2 * ${sd}^2 / ${b}^2`,
        };
      },
      (rng) => {
        const [what, unit, xbar0, sd, n] = rng.pick(SC);
        const xbar = Number(xbar0.toFixed(2));
        const [lv, a] = rng.pick(LV);
        const moe = cv(a) * sd / Math.sqrt(n);
        const L = xbar - moe, U = xbar + moe;
        const inside = rng() < 0.5;
        const claim = Number((inside ? xbar + moe * 0.5 : U + moe * 0.6).toFixed(2));
        return {
          title: 'Using a CI',
          text: `<p>A ${lv}% z-interval for the mean ${what} (σ = ${sd}, n = ${n}) is [${S.r(L, 3)}, ${S.r(U, 3)}].</p>`,
          parts: [
            { label: '(a) The point estimate \\(\\bar x\\)', answer: (L + U) / 2 },
            { label: '(b) The margin of error', answer: (U - L) / 2 },
            { label: `(c) Someone claims the true mean is ${claim}. Based on the CI…`, type: 'mc', choices: ['It is a reasonable estimate (inside the CI)', 'It is not a reasonable estimate (outside the CI)'], answer: inside ? 0 : 1 },
            { label: '(d) If σ were larger (same n and confidence), the interval would be…', type: 'mc', choices: ['wider', 'narrower', 'the same'], answer: 0 },
            { label: '(e) If n were larger, the interval would be…', type: 'mc', choices: ['wider', 'narrower', 'the same'], answer: 1 },
            { label: `(f) If we used ${lv === 99 ? 90 : 99}% confidence instead of ${lv}%, the interval would be…`, type: 'mc', choices: ['wider', 'narrower', 'the same'], answer: lv === 99 ? 1 : 0 },
          ],
          solution: String.raw`<ul>
<li>(a) The midpoint: \((L+U)/2 = ${S.r((L + U) / 2)}\)</li>
<li>(b) Half the width: \((U-L)/2 = ${S.r((U - L) / 2)}\)</li>
<li>(c) ${claim} is ${inside ? 'inside' : 'outside'} [${S.r(L, 3)}, ${S.r(U, 3)}], so it is ${inside ? 'a reasonable' : 'an unreasonable'} estimate of the true mean.</li>
<li>(d) Larger σ → larger margin of error → wider.</li>
<li>(e) Larger n → smaller \(\sigma/\sqrt n\) → narrower.</li>
<li>(f) ${lv === 99 ? 'Lower confidence → larger α → smaller critical value → narrower (less confidence, more precision).' : 'Higher confidence → smaller α → larger critical value → wider.'}</li></ul>`,
        };
      },
    ],
  });
})();
