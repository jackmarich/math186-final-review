// Section 6 — CI for a proportion — HW 11 Q4, HW 12 Q1, lecture smartphones / voters
(function () {
  const LV = [[90, 0.1], [95, 0.05], [98, 0.02], [99, 0.01]];
  const SC = [
    ['drivers', 'say they always buckle up'], ['adult residents', 'own a smartphone'], ['students', 'are registered voters'],
    ['people', 'feel the president is doing an acceptable job'], ['customers', 'would recommend the store'], ['patients', 'reported side effects'],
  ];
  const cv = (a) => S.qnorm(1 - a / 2);
  TOPICS.push({
    id: 'ci-prop', num: 6, group: 'Confidence Intervals',
    title: 'CI for a Proportion', hw: 'HW 11 Q4 · HW 12 Q1 · lecture: smartphones, voters',
    lesson: String.raw`
<p>The population proportion \(p\) is unknown, so we estimate it with \(\hat p = x/n\) everywhere, including the standard error.</p>
<div class="keybox">\[\hat p \pm z_{\alpha/2}\sqrt{\frac{\hat p(1-\hat p)}{n}}\]
<b>Conditions:</b> \(n\hat p \ge 10\) (successes) and \(n(1-\hat p) \ge 10\) (failures). Proportions always use <b>z</b>, never t.</div>
<div class="example"><b>Worked example (lecture).</b> 421 of 500 adults own a smartphone. 95% CI?
<details class="ex"><summary>Show solution</summary>
<p>Successes 421 ≥ 10 and failures 79 ≥ 10. ✓</p>
<pre class="rcode">phat &lt;- 421 / 500
## 95% -> 5% -> 5%/2 -> 1 - 5%/2
crit_val &lt;- qnorm(p = 1 - 0.05/2)
moe &lt;- crit_val * sqrt(phat * (1 - phat) / 500)   # 0.03197037
c(phat - moe, phat + moe)                         # 0.8100296 0.8739704</pre>
<p>We are 95% confident that between 81% and 87.4% of all adult residents of this city have smartphones.</p></details></div>
<p>An election poll that says "40% ± 3 points with 95% confidence" has point estimate 0.40, margin of error 0.03, and CI [0.37, 0.43].</p>
<div class="trap"><b>Traps:</b> (1) The HW 12 key's code writes <code>s &lt;- phat * (1 - phat) / n</code> and then <code>sqrt(s)</code>: that <code>s</code> is a <i>variance</i>, so don't forget the square root. (2) The HW 11 Q4 key checks "0.4(1200)", but it should be 0.39(1200) = 468. Same conclusion. (3) Write percentages in context: "between 76.1% and 83.9% of drivers".</div>`,
    problems: [
      () => {
        const ph = 0.8, n = 400, c = cv(0.05), moe = c * Math.sqrt(ph * (1 - ph) / n);
        return {
          title: 'Seat belts (HW 12 Q1)',
          text: `<p>An insurance company surveys 400 drivers; 320 say they always buckle up.</p>`,
          parts: [
            { label: '(a) The point estimate \\(\\hat p\\)', answer: 0.8 },
            { label: '(b) Number of failures \\(n(1-\\hat p)\\)', answer: 80, tol: 0 },
            { label: '(c) The margin of error for 95% confidence', answer: moe },
            { label: '(d) Lower bound', answer: ph - moe },
            { label: '(e) Upper bound', answer: ph + moe },
            { label: '(f) The correct interpretation', type: 'mc', choices: ['We are 95% confident that between 76.1% and 83.9% of all drivers always buckle up.', 'There is a 95% chance that p̂ is between 0.761 and 0.839.', '95% of drivers buckle up between 76.1% and 83.9% of the time.', '95% of samples have p̂ = 0.8.'], answer: 0 },
          ],
          solution: String.raw`<ul>
<li>(a) \(\hat p = 320/400 = 0.8\)</li>
<li>(b) Successes 320 ≥ 10, failures 80 ≥ 10, so the normal approximation is fine.</li>
<li>(c) \(1.959964\sqrt{0.8(0.2)/400} = ${S.r(moe)}\)</li>
<li>(d)–(e) [${S.r(ph - moe)}, ${S.r(ph + moe)}]</li>
<li>(f) The confidence is about the <b>population</b> proportion, using her template "We are 95% confident that…".</li></ul>`,
          r: `n <- 400\nphat <- 320/400\ncrit_val <- qnorm(p = 1 - 0.05/2)\nmoe <- crit_val * sqrt(phat * (1 - phat) / n)\nc(phat - moe, phat + moe)`,
        };
      },
      (rng) => {
        const [who, what] = rng.pick(SC);
        const n = rng.pick([150, 200, 300, 400, 500, 800, 1200]);
        const x = Math.round(n * (0.15 + rng() * 0.7));
        const ph = x / n;
        const [lv, a] = rng.pick(LV);
        const c = cv(a), moe = c * Math.sqrt(ph * (1 - ph) / n);
        return {
          title: `Proportion of ${who}`,
          text: `<p>In a random sample of ${n} ${who}, ${x} ${what}. Construct a ${lv}% confidence interval for the population proportion.</p>`,
          parts: [
            { label: '(a) \\(\\hat p\\)', answer: ph },
            { label: '(b) The critical value', answer: c },
            { label: '(c) The margin of error', answer: moe },
            { label: '(d) Lower bound', answer: ph - moe },
            { label: '(e) Upper bound', answer: ph + moe },
          ],
          solution: String.raw`<p>Check: \(n\hat p = ${x} \ge 10\), \(n(1-\hat p) = ${n - x} \ge 10\). ✓</p><ul>
<li>(a) \(${x}/${n} = ${S.r(ph)}\)</li>
<li>(b) <code>qnorm(p = 1 - ${a}/2)</code> = ${S.r(c, 6)}</li>
<li>(c) \(${S.r(c)}\sqrt{${S.r(ph)}(1-${S.r(ph)})/${n}} = ${S.r(moe)}\)</li>
<li>(d)–(e) [${S.r(ph - moe)}, ${S.r(ph + moe)}]. We are ${lv}% confident that between ${S.r((ph - moe) * 100, 1)}% and ${S.r((ph + moe) * 100, 1)}% of all ${who} ${what}.</li></ul>`,
          r: `phat <- ${x} / ${n}\ncrit_val <- qnorm(p = 1 - ${a}/2)\nmoe <- crit_val * sqrt(phat * (1 - phat) / ${n})\nc(phat - moe, phat + moe)`,
        };
      },
      (rng) => {
        const n = rng.pick([20, 25, 40, 60]), x = rng.pick([3, 4, 6, 8]);
        const ph0 = rng.pick([0.4, 0.45, 0.52, 0.6]), m = rng.pick([0.02, 0.03, 0.04]);
        return {
          title: 'Proportion CI reasoning',
          text: `<p>Answer each part.</p>`,
          parts: [
            { label: `(a) ${x} successes out of ${n}. Can we use the z-interval for p?`, type: 'mc', choices: ['No: fewer than 10 successes', 'Yes: n ≥ 20', 'Yes, but with t instead'], answer: 0 },
            { label: `(b) A poll reports ${Math.round(ph0 * 100)}% ± ${Math.round(m * 100)} points. The lower bound of the CI (as a decimal)`, answer: ph0 - m },
            { label: '(c) The same poll with 4 times as many people would have a margin of error of about… (decimal)', answer: m / 2 },
            { label: '(d) Which distribution is used for a CI for a proportion?', type: 'mc', choices: ['Standard normal (z)', 't with n − 1 df', 'Binomial'], answer: 0 },
          ],
          solution: String.raw`<ul>
<li>(a) \(n\hat p = ${x} < 10\): the success condition fails.</li>
<li>(b) \(${ph0} - ${m} = ${S.r(ph0 - m)}\)</li>
<li>(c) The MOE has \(\sqrt n\) in the denominator: 4× n → half the MOE ≈ ${S.r(m / 2)}.</li>
<li>(d) z: \(\hat p\) is approximately normal by the CLT.</li></ul>`,
        };
      },
    ],
  });
})();
