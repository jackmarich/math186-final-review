// Section 11 — Reading t.test / prop.test output, CI ↔ test, choosing the test — Lab 12, lecture loans
(function () {
  const sig = (x, d = 5) => { const v = Number(x.toPrecision(d)); return String(v); };
  const pfmt = (p) => { if (p < 2.2e-16) return '< 2.2e-16'; if (p >= 1e-4) return sig(p, 4); const [m, e] = p.toExponential(3).split('e'); const ex = Number(e); return `${Number(m)}e${ex < 0 ? '-' : '+'}${String(Math.abs(ex)).padStart(2, '0')}`; };
  window.HT.pfmt = pfmt;
  const altTxt = { two: 'not equal to', greater: 'greater than', less: 'less than' };
  function oneT(dat, mu0, alt, lv, name) {
    const n = dat.length, xbar = S.avg(dat), s = S.sd(dat), t = (xbar - mu0) / (s / Math.sqrt(n));
    const p = alt === 'greater' ? 1 - S.pt(t, n - 1) : alt === 'less' ? S.pt(t, n - 1) : 2 * (1 - S.pt(Math.abs(t), n - 1));
    const a = 1 - lv;
    let L, U;
    if (alt === 'two') { const c = S.qt(1 - a / 2, n - 1); L = xbar - c * s / Math.sqrt(n); U = xbar + c * s / Math.sqrt(n); }
    else if (alt === 'greater') { L = xbar - S.qt(1 - a, n - 1) * s / Math.sqrt(n); U = Infinity; } else { L = -Infinity; U = xbar + S.qt(1 - a, n - 1) * s / Math.sqrt(n); }
    const f = (v) => (v === Infinity ? 'Inf' : v === -Infinity ? '-Inf' : sig(v, 7));
    const out = `\n\tOne Sample t-test\n\ndata:  ${name}\nt = ${sig(t)}, df = ${n - 1}, p-value = ${pfmt(p)}\nalternative hypothesis: true mean is ${altTxt[alt]} ${mu0}\n${Math.round(lv * 100)} percent confidence interval:\n ${f(L)} ${f(U)}\nsample estimates:\nmean of x \n ${sig(xbar, 7)} `;
    return { n, xbar, s, t, p, L, U, out };
  }
  const DATA = [
    ['mtcars$mpg', [21, 21, 22.8, 21.4, 18.7, 18.1, 14.3, 24.4, 22.8, 19.2, 17.8, 16.4, 17.3, 15.2, 10.4, 10.4, 14.7, 32.4, 30.4, 33.9, 21.5, 15.5, 15.2, 13.3, 19.2, 27.3, 26, 30.4, 15.8, 19.7, 15, 21.4], [12, 18, 20, 22]],
    ['repay', [14.2, 9.8, 18.5, 22.1, 7.4, 15.6, 12.9, 19.8, 11.3, 16.7, 25.4, 10.2, 13.8, 17.5, 8.9, 20.3, 14.9, 12.1, 21.7, 16.2], [14, 12, 17]],
    ['scores', [65, 65, 70, 67, 66, 63, 63, 68, 72, 71], [65, 63, 70]],
  ];
  const WHICH = [
    ['Average number of hours students sleep (one numerical variable) compared with 8 hours.', 0],
    ['Is the proportion of students who own a car (yes/no) different from 40%?', 1],
    ['Do mean exam scores differ between two separate lecture sections?', 2],
    ['Is the proportion of smokers different between men and women?', 3],
    ['Blood pressure measured on the same patients before and after a drug.', 4],
    ['Mean age of drivers in fatal crashes, by sex (two independent groups).', 2],
    ['Weights of the same 12 rats at week 1 and week 4.', 4],
    ['Percent of helmet wearers in the Northeast vs the Southeast.', 3],
    ['Is the average commute time in a city more than 30 minutes?', 0],
    ['Is the share of voters supporting a measure above 50%?', 1],
  ];
  const TESTS = ['One-sample t-test for μ', 'One-proportion z-test', 'Two-sample (Welch) t-test', 'Two-proportion z-test', 'Paired t-test'];
  TOPICS.push({
    id: 'ht-output', num: 11, group: 'Hypothesis Testing',
    title: 'R Output, CIs & Choosing a Test', hw: 'Lab 12 · lecture: student-loan repayment',
    lesson: String.raw`
<h3>Which test? (Lab 12)</h3>
${UI.table([['Data', 'Test', 'R'], ['One numerical variable', 'One-sample t-test for μ', '<code>t.test(x, mu = μ0)</code>'], ['One categorical variable (2 levels)', 'One-proportion z-test', '<code>prop.test(x, n, p = p0, correct = FALSE)</code>'], ['Numerical + categorical (2 independent groups)', 'Two-sample (Welch) t-test', '<code>t.test(x, y)</code>'], ['Two categorical variables (2 levels each)', 'Two-proportion z-test', '<code>prop.test(x = c(xA, xB), n = c(nA, nB), correct = FALSE)</code>'], ['Same subjects measured twice', 'Paired t-test', '<code>t.test(x, y, paired = TRUE)</code>']])}
<p>R has no built-in one-sample z-test for a mean; you compute that one by hand. <code>t.test()</code> arguments: <code>x</code>, <code>y</code>, <code>mu</code> (null value), <code>alternative = "two.sided" / "greater" / "less"</code>, <code>conf.level</code> (= 1 − α), <code>paired</code>.</p>
<h3>Reading the output</h3>
<pre class="rcode">t.test(x = dat, mu = 14, alternative = "two.sided", conf.level = 0.95)

	One Sample t-test

data:  dat
t = 1.4121, df = 74, p-value = 0.1621
alternative hypothesis: true mean is not equal to 14
95 percent confidence interval:
 13.59604 16.36929
sample estimates:
mean of x 
 14.98267 </pre>
<p>t = test statistic, df = n − 1 (so n = 75), p-value, the CI, and \(\bar x\). Here p = 0.1621 > 0.05 → do not reject H₀: there is <b>not</b> sufficient evidence that the mean differs from 14 years.</p>
<div class="keybox"><b>CI ↔ test.</b> A two-sided test at level α agrees with the \(100(1-\alpha)\%\) CI: if the CI <b>contains</b> the null value → fail to reject H₀; if it <b>doesn't</b> → reject H₀. Above, 14 is inside (13.60, 16.37), so fail to reject. One-sided alternatives give a one-sided CI like <code>-1.629319 Inf</code>.</div>
<div class="trap"><b>Traps:</b> (1) <code>conf.level = 0.99</code> means α = 0.01. Lab 13's mtcars correlation test has p = 0.017, which is <i>not</i> significant at 0.01. (2) The lecture slide for this example wrongly says the data "show sufficient evidence that the mean is 14". After failing to reject, you can never conclude H₀ is true.</div>`,
    problems: [
      () => {
        const dat = DATA[0][1], R = oneT(dat, 12, 'two', 0.95, 'mtcars$mpg');
        return {
          title: 'mtcars mpg (Lab 12)',
          text: `<pre class="rcode">t.test(x = mtcars$mpg, mu = 12, alternative = "two.sided", conf.level = 0.95,\n       paired = FALSE)\n${R.out}</pre>`,
          parts: [
            { label: '(a) The sample size n', answer: 32, tol: 0 },
            { label: '(b) The null value μ₀', answer: 12, tol: 0 },
            { label: '(c) The test statistic', answer: R.t },
            { label: '(d) Decision at α = 0.05', type: 'mc', choices: ['Reject H₀', 'Do not reject H₀'], answer: 0 },
            { label: '(e) How does the CI tell you the same thing?', type: 'mc', choices: ['12 is not in (17.92, 22.26), so 12 is not a reasonable value of μ', '12 is in the CI', 'The CI cannot be used here'], answer: 0 },
            { label: '(f) Would H₀: μ = 20 be rejected at α = 0.05?', type: 'mc', choices: ['No: 20 is inside the 95% CI', 'Yes'], answer: 0 },
          ],
          solution: String.raw`<ul><li>(a) df = 31 = n − 1 → n = 32. (b) "true mean is not equal to 12".</li><li>(c) t = ${S.r(R.t)}.</li>
<li>(d) p-value = 1.463e-08 &lt; 0.05 → reject. There is sufficient evidence that the mean mpg differs from 12.</li><li>(e)–(f) 95% CI ↔ α = 0.05 two-sided test: 12 is outside → reject; 20 is inside → do not reject.</li></ul>`,
          r: `t.test(x = mtcars$mpg, mu = 12, alternative = "two.sided", conf.level = 0.95)`,
        };
      },
      (rng) => {
        const [name, dat, nulls] = rng.pick(DATA);
        const mu0 = rng.pick(nulls), alt = rng.pick(['two', 'two', 'greater', 'less']), lv = rng.pick([0.9, 0.95, 0.99]);
        const R = oneT(dat, mu0, alt, lv, name);
        const a = Number((1 - lv).toFixed(2));
        return {
          title: 'Read the t.test output',
          text: `<pre class="rcode">t.test(x = ${name}, mu = ${mu0}, alternative = "${alt === 'two' ? 'two.sided' : alt}", conf.level = ${lv})\n${R.out}</pre>`,
          parts: [
            { label: '(a) Sample size n', answer: R.n, tol: 0 },
            { label: '(b) The sample mean', answer: R.xbar },
            { label: '(c) The significance level implied by conf.level', answer: a },
            { label: '(d) The alternative hypothesis', type: 'mc', choices: [`Hₐ: μ ≠ ${mu0}`, `Hₐ: μ > ${mu0}`, `Hₐ: μ < ${mu0}`], answer: alt === 'two' ? 0 : alt === 'greater' ? 1 : 2 },
            { label: '(e) Decision at that α', type: 'mc', choices: ['Reject H₀', 'Do not reject H₀'], answer: R.p < a ? 0 : 1 },
          ],
          solution: String.raw`<ul><li>(a) df = ${R.n - 1} → n = ${R.n}.</li><li>(b) "mean of x" = ${S.r(R.xbar)}.</li><li>(c) α = 1 − ${lv} = ${a}.</li>
<li>(e) p-value = ${pfmt(R.p)} ${R.p < a ? '&lt;' : '≥'} ${a} → ${R.p < a ? 'reject H₀' : 'do not reject H₀'}.${alt === 'two' ? ` Consistent with the CI: ${mu0} is ${R.L <= mu0 && mu0 <= R.U ? 'inside' : 'outside'} it.` : ''}</li></ul>`,
        };
      },
      (rng) => {
        const qs = rng.shuffle(WHICH).slice(0, 4);
        const lv = rng.pick([0.9, 0.95, 0.99]);
        const L = Number((rng.int(20, 60) / 10).toFixed(1)), U = Number((L + rng.int(8, 30) / 10).toFixed(1));
        const inside = rng() < 0.5;
        const mu0 = Number((inside ? (L + U) / 2 : U + 0.4).toFixed(2));
        return {
          title: 'Choose the test · CI vs test',
          text: `<p>Which test fits each study?</p>`,
          parts: [
            ...qs.map((q, i) => ({ label: `(${'abcd'[i]}) ${q[0]}`, type: 'mc', choices: TESTS, answer: q[1] })),
            { label: `(e) A ${Math.round(lv * 100)}% CI for μ is (${L}, ${U}). Two-sided test of H₀: μ = ${mu0} at α = ${S.r(1 - lv, 2)}?`, type: 'mc', choices: ['Reject H₀', 'Do not reject H₀'], answer: inside ? 1 : 0 },
          ],
          solution: String.raw`<ul>${qs.map((q, i) => `<li>(${'abcd'[i]}) ${TESTS[q[1]]}</li>`).join('')}<li>(e) ${mu0} is ${inside ? 'inside' : 'outside'} the CI → ${inside ? 'do not reject' : 'reject'} H₀.</li></ul>`,
        };
      },
    ],
  });
})();
