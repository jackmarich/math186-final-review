// Section 5 — t-interval for μ (σ unknown) — HW 11 Q3, lecture acupuncture, Lab 10 cv_calc
(function () {
  const LV = [[90, 0.1], [95, 0.05], [98, 0.02], [99, 0.01]];
  const SC = [
    ['time using training wheels', 'months', 6, 3], ['sleep per night', 'hours', 6.8, 1.3], ['study time per week', 'hours', 14.2, 4.5],
    ['cholesterol reduction', 'mg/dL', 18, 7.5], ['wait time at the DMV', 'minutes', 42, 12], ['textbook price', 'dollars', 88, 21],
  ];
  const DATA = [
    [8.6, 9.4, 7.9, 6.8, 8.3, 7.3, 9.2, 9.6, 8.7, 11.4, 10.3, 5.4, 8.1, 5.5, 6.9],
    [12.1, 9.8, 11.4, 10.2, 13.5, 8.9, 10.7, 12.8, 11.1, 9.5],
    [3.2, 4.1, 2.8, 3.9, 4.6, 3.3, 2.5, 3.8, 4.2, 3.6, 3.0, 4.4],
    [21, 25, 19, 28, 23, 26, 22, 30, 24, 20, 27, 25],
  ];
  const ct = (a, df) => S.qt(1 - a / 2, df);
  TOPICS.push({
    id: 'ci-t', num: 5, group: 'Confidence Intervals',
    title: 't-Interval for μ', hw: 'HW 11 Q3 · HW 12 · lecture: acupuncture data',
    lesson: String.raw`
<p>In practice σ is rarely known. Replacing σ with the sample SD \(s\) gives a <b>t-distribution</b> (Gosset, "Student"):</p>
\[\frac{\bar X - \mu}{s/\sqrt n} \sim t_{n-1}\]
<div class="keybox"><b>Use t when:</b> the population is approximately normal (or n is sufficiently large) <b>and σ is unknown</b>.
\[\bar X \pm t_{\alpha/2,\,n-1}\,\frac{s}{\sqrt n} \qquad \text{R: } \texttt{qt(p = 1 - alpha/2, df = n - 1)}\]</div>
<h3>t-distribution facts</h3>
<ul><li>Mean 0, symmetric about 0, bell-shaped like \(N(0,1)\).</li>
<li><b>Thicker tails</b>, shorter center: more spread than the standard normal.</li>
<li>The shape depends on the <b>degrees of freedom</b> \(df = n - 1\). As df increases, it approaches \(N(0,1)\).</li>
<li>Why \(n-1\)? The deviations \(x - \bar x\) sum to zero, so only \(n - 1\) of them vary freely.</li></ul>
<p>R: <code>dt()</code>, <code>pt(q = , df = )</code>, <code>qt(p = , df = )</code>. Example: <code>qt(p = 1 - 0.04/2, df = 29)</code> = 2.150325.</p>
<div class="example"><b>Worked example (lecture).</b> Acupuncture sensory rates for 15 subjects, population assumed normal. 95% CI?
<details class="ex"><summary>Show solution</summary>
<pre class="rcode">dat &lt;- c(8.6, 9.4, 7.9, 6.8, 8.3, 7.3, 9.2, 9.6, 8.7,
         11.4, 10.3, 5.4, 8.1, 5.5, 6.9)
xbar &lt;- mean(dat)                            # 8.226667
crit_val &lt;- qt(p = 1 - 0.05/2, df = 14)      # 2.144787
moe &lt;- crit_val * sd(dat) / sqrt(15)         # 0.9260547
c(xbar - moe, xbar + moe)                    # 7.300612 9.152721</pre>
<p>We are 95% confident that the true mean sensory rate for the population is between 7.30 and 9.15.</p></details></div>
<p><b>Lab 10 function</b> for t critical values:</p>
<pre class="rcode">cv_calc &lt;- function(conf.lvl, n) {
  alpha &lt;- 1 - conf.lvl
  crit_val &lt;- qt(p = 1 - alpha / 2, df = n - 1)
  c(-crit_val, crit_val)
}
cv_calc(conf.lvl = 0.95, n = 20)    # -2.093024  2.093024</pre>
<div class="trap"><b>Traps:</b> (1) df = <b>n − 1</b>, not n. (2) With raw data, use <code>sd(dat)</code> (that's s) and t, not qnorm. (3) For the same confidence, \(t_{\alpha/2,n-1} > z_{\alpha/2}\): t-intervals are a bit wider.</div>`,
    problems: [
      () => {
        const c = ct(0.1, 33), moe = c * 3 / Math.sqrt(34), c2 = ct(0.02, 33), moe2 = c2 * 3 / Math.sqrt(34);
        return {
          title: 'Training wheels (HW 11 Q3)',
          text: `<p>34 children used training wheels for a mean of 6 months with a <b>sample</b> standard deviation of 3 months. The population is normal.</p>`,
          parts: [
            { label: '(a) Which distribution?', type: 'mc', choices: ['Normal (z)', 'Student\'s t: σ is unknown', 'Binomial'], answer: 1 },
            { label: '(b) Degrees of freedom', answer: 33, tol: 0 },
            { label: '(c) \\(t_{0.05,33}\\) for a 90% CI', answer: c },
            { label: '(d) Lower bound of the 90% CI', answer: 6 - moe },
            { label: '(e) Upper bound of the 90% CI', answer: 6 + moe },
            { label: '(f) Upper bound of the 98% CI', answer: 6 + moe2 },
            { label: '(g) Why is the 98% interval wider?', type: 'mc', choices: ['A smaller α gives a larger critical value', 'The sample size changed', 'The sample mean changed'], answer: 0 },
          ],
          solution: String.raw`<ul>
<li>(a)–(b) The population is approximately normal and σ is unknown → t with df = 34 − 1 = 33.</li>
<li>(c) <code>qt(p = 1 - 0.1/2, df = 33)</code> = ${S.r(c, 6)}</li>
<li>(d)–(e) moe = \(${S.r(c)} \times 3/\sqrt{34} = ${S.r(moe)}\) → [${S.r(6 - moe)}, ${S.r(6 + moe)}]</li>
<li>(f) <code>qt(p = 1 - 0.02/2, df = 33)</code> = ${S.r(c2)} → [${S.r(6 - moe2)}, ${S.r(6 + moe2)}]</li>
<li>(g) Smaller α → larger critical value → wider.</li></ul>`,
          r: `xbar <- 6\ncrit_val <- qt(p = 1 - 0.1/2, df = 33)\nmoe <- crit_val * 3 / sqrt(34)\nc(xbar - moe, xbar + moe)\ncrit_val <- qt(p = 1 - 0.02/2, df = 33)\nmoe <- crit_val * 3 / sqrt(34)\nc(xbar - moe, xbar + moe)`,
        };
      },
      (rng) => {
        const [what, unit, m0, s0] = rng.pick(SC);
        const n = rng.pick([10, 12, 15, 20, 25, 30, 41]);
        const xbar = Number((m0 * (0.92 + rng() * 0.16)).toFixed(2)), s = Number((s0 * (0.85 + rng() * 0.3)).toFixed(2));
        const [lv, a] = rng.pick(LV);
        const c = ct(a, n - 1), moe = c * s / Math.sqrt(n);
        return {
          title: `t-interval: ${what}`,
          text: `<p>A random sample of ${n} has mean ${what} \\(\\bar x = ${xbar}\\) ${unit} and standard deviation \\(s = ${s}\\) ${unit}. The population is approximately normal. Build a ${lv}% CI for μ.</p>`,
          parts: [
            { label: '(a) Degrees of freedom', answer: n - 1, tol: 0 },
            { label: '(b) The critical value', answer: c },
            { label: '(c) The margin of error', answer: moe },
            { label: '(d) Lower bound', answer: xbar - moe },
            { label: '(e) Upper bound', answer: xbar + moe },
          ],
          solution: String.raw`<p>σ is unknown (only s), so use t with df = ${n - 1}.</p><ul>
<li>(b) <code>qt(p = 1 - ${a}/2, df = ${n - 1})</code> = ${S.r(c, 6)}</li>
<li>(c) \(${S.r(c)} \times ${s}/\sqrt{${n}} = ${S.r(moe)}\)</li>
<li>(d)–(e) [${S.r(xbar - moe)}, ${S.r(xbar + moe)}]. We are ${lv}% confident that the true population mean ${what} lies between ${S.r(xbar - moe, 2)} and ${S.r(xbar + moe, 2)} ${unit}.</li></ul>`,
          r: `xbar <- ${xbar}\ncrit_val <- qt(p = 1 - ${a}/2, df = ${n - 1})\nmoe <- crit_val * ${s} / sqrt(${n})\nc(xbar - moe, xbar + moe)`,
        };
      },
      (rng) => {
        const dat = rng.pick(DATA), n = dat.length;
        const [lv, a] = rng.pick(LV);
        const xbar = S.avg(dat), s = S.sd(dat), c = ct(a, n - 1), moe = c * s / Math.sqrt(n);
        const vec = `c(${dat.join(', ')})`;
        return {
          title: 'CI from raw data',
          text: `<p>Read the R code. The population is assumed normal.</p><pre class="rcode">dat &lt;- ${vec}\nxbar &lt;- mean(dat)\ncrit_val &lt;- qt(p = 1 - ${a}/2, df = ${n - 1})\nmoe &lt;- crit_val * sd(dat) / sqrt(${n})\nc(xbar - moe, xbar + moe)</pre>`,
          parts: [
            { label: '(a) What confidence level is this?', type: 'mc', choices: LV.map((l) => `${l[0]}%`), answer: LV.findIndex((l) => l[1] === a) },
            { label: '(b) Why <code>qt</code> instead of <code>qnorm</code>?', type: 'mc', choices: ['σ is unknown, so we estimate it with sd(dat)', 'The sample is large', 'The data are proportions'], answer: 0 },
            { label: '(c) The value of <code>xbar</code>', answer: xbar },
            { label: '(d) The value of <code>sd(dat)</code>', answer: s },
            { label: '(e) The upper bound printed by the last line', answer: xbar + moe },
          ],
          solution: String.raw`<ul>
<li>(a) <code>1 - ${a}/2</code> → α = ${a} → ${lv}%.</li>
<li>(b) σ is unknown, so the margin of error uses s and a t critical value with df = n − 1 = ${n - 1}.</li>
<li>(c) \(\bar x = ${S.r(xbar)}\); (d) \(s = ${S.r(s)}\)</li>
<li>(e) crit_val = ${S.r(c)}, moe = ${S.r(moe)}, CI = [${S.r(xbar - moe)}, ${S.r(xbar + moe)}].</li></ul>`,
          r: `dat <- ${vec}\nxbar <- mean(dat)\ncrit_val <- qt(p = 1 - ${a}/2, df = ${n - 1})\nmoe <- crit_val * sd(dat) / sqrt(${n})\nc(xbar - moe, xbar + moe)`,
        };
      },
    ],
  });
})();
