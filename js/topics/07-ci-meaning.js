// Section 7 — Interpreting CIs, width, coverage simulation — HW 12 conceptual, Lab 11
(function () {
  const STATEMENTS = [
    ['We are 95% confident that the true population mean lies between L and U.', true],
    ['There is a 95% probability that μ is between L and U.', false],
    ['95% of the sample values lie between L and U.', false],
    ['95% of the time, the sample mean is between L and U.', false],
    ['If we repeated the sampling many times, about 95% of the intervals built this way would contain μ.', true],
    ['The interval definitely contains the population mean.', false],
  ];
  const coverage = (lv, n, reps, sigma, mu) => `set.seed(186)\nalpha <- ${S.r(1 - lv / 100, 2)}\ncrit_val <- qnorm(p = 1 - alpha/2)\nmoe <- crit_val * ${sigma} / sqrt(${n})\nout <- matrix(0, nrow = 1, ncol = ${reps})\nfor (i in 1:${reps}) {\n  smpl <- rnorm(n = ${n}, mean = ${mu}, sd = ${sigma})\n  smpl_mean <- mean(smpl)\n  L <- smpl_mean - moe\n  U <- smpl_mean + moe\n  out[, i] <- L <= ${mu} & U >= ${mu}\n}\nmean(out)`;
  TOPICS.push({
    id: 'ci-meaning', num: 7, group: 'Confidence Intervals',
    title: 'Interpretation, Width & Coverage', hw: 'HW 12 conceptual · Lab 11 (for loops, coverage)',
    lesson: String.raw`
<h3>Interpretation (her template)</h3>
<div class="keybox">"We are 100(1 − α)% confident that the population parameter lies between L and U."</div>
<p>The parameter is <b>fixed</b>; the interval is what's random. "95% confidence" means that over many repeated samples, about 95% of the intervals built this way contain the true value. For one interval we don't know for sure whether it does.</p>
<p>Values <b>inside</b> the CI are reasonable estimates of the parameter; values <b>outside</b> are unreasonable.</p>
<h3>What affects the margin of error?</h3>
${UI.table([['Change', 'Margin of error / width'], ['Higher confidence level (smaller α)', 'larger critical value → <b>wider</b>'], ['Larger σ (more variable population)', '<b>wider</b>'], ['Larger n', '<b>narrower</b>']])}
<p>More confidence comes at a cost: less precision. To get higher confidence with the <i>same</i> margin of error, increase n.</p>
<h3>Coverage simulation (Lab 11)</h3>
<pre class="rcode">${coverage(95, 10, 1000, 3, 2)}
[1] 0.958</pre>
<p>A <b>for loop</b> has three parts: the <b>output</b> (allocate space first: <code>matrix(0, nrow = 1, ncol = 1000)</code>), the <b>sequence</b> (<code>for (i in 1:1000)</code>), and the <b>body</b>. <code>L &lt;= 2 &amp; U &gt;= 2</code> is TRUE (1) when the interval captures μ = 2, so <code>mean(out)</code> is the fraction of intervals that contain μ, close to 0.95.</p>
<p>For a proportion, the margin of error goes <b>inside</b> the loop because it depends on \(\hat p\), which changes every sample: <code>phat &lt;- mean(smpl)</code>, <code>moe &lt;- crit_val * sqrt(phat * (1 - phat) / n)</code>.</p>
<div class="trap"><b>Traps:</b> (1) Never say "95% probability that μ is in this interval". (2) A CI is about the <b>population mean</b>, not individual values or the sample mean. (3) Write "confident" (her slides sometimes say "confidence" by typo).</div>`,
    problems: [
      () => ({
        title: 'SAR cell phones (lecture)',
        text: `<p>A 98% z-interval for the mean SAR of cell phones (σ = 0.337, n = 30) is [0.8806, 1.1669] W/kg. The FCC limit is 1.6 W/kg.</p>`,
        parts: [
          { label: '(a) If σ were 0.5 instead of 0.337, the margin of error would…', type: 'mc', choices: ['increase', 'decrease', 'stay the same'], answer: 0 },
          { label: '(b) If n went up to 50, the margin of error would…', type: 'mc', choices: ['increase', 'decrease', 'stay the same'], answer: 1 },
          { label: '(c) If α were smaller, the margin of error would…', type: 'mc', choices: ['increase', 'decrease', 'stay the same'], answer: 0 },
          { label: '(d) The margin of error of this interval', answer: S.qnorm(0.99) * 0.337 / Math.sqrt(30) },
          { label: '(e) Is 1.6 a reasonable value for the mean SAR?', type: 'mc', choices: ['No: 1.6 is outside the CI', 'Yes: 1.6 is the limit', 'Can\'t tell'], answer: 0 },
        ],
        solution: String.raw`<ul><li>(a) Larger σ → larger MOE.</li><li>(b) Larger n → smaller MOE.</li><li>(c) Smaller α → higher confidence → larger \(z_{\alpha/2}\) → larger MOE.</li>
<li>(d) <code>qnorm(p = 1 - 0.02/2) * .337 / sqrt(30)</code> = 0.1431 (= half the width).</li>
<li>(e) 1.6 is outside [0.88, 1.17], so it's not a reasonable estimate of the mean.</li></ul>`,
        r: `crit_val <- qnorm(p = 1 - 0.02/2)\nmoe <- crit_val * .337 / sqrt(30)\nmoe`,
      }),
      (rng) => {
        const st = rng.shuffle(STATEMENTS).slice(0, 4);
        const lv = rng.pick([90, 95, 99]);
        const f = (s) => s.replace(/95%/g, lv + '%').replace(/0\.95/g, lv / 100);
        return {
          title: 'Right or wrong interpretation?',
          text: `<p>A ${lv}% confidence interval for a population mean μ is [L, U]. Is each statement a correct interpretation?</p>`,
          parts: st.map((s, i) => ({ label: `(${'abcd'[i]}) "${f(s[0])}"`, type: 'mc', choices: ['Correct', 'Incorrect'], answer: s[1] ? 0 : 1 })),
          solution: String.raw`<ul>${st.map((s, i) => `<li>(${'abcd'[i]}) ${s[1] ? 'Correct.' : 'Incorrect.'} ${s[1] ? '' : s[0].includes('probability') ? 'μ is fixed; the confidence is in the method, not a probability about this one interval.' : s[0].includes('sample values') ? 'A CI is about the parameter, not individual data values.' : s[0].includes('sample mean') ? 'The sample mean is always the center of its own interval.' : 'We never know for sure whether one interval contains μ.'}</li>`).join('')}</ul>`,
        };
      },
      (rng) => {
        const lv = rng.pick([90, 95, 98, 99]), n = rng.pick([10, 15, 25]), reps = rng.pick([500, 1000, 2000]);
        const sigma = rng.pick([2, 3, 4]), mu = rng.pick([2, 5, 10]);
        return {
          title: 'Read the coverage loop',
          text: `<p>Read this R code (Lab 11 style):</p><pre class="rcode">${coverage(lv, n, reps, sigma, mu).replace(/</g, '&lt;').replace(/>/g, '&gt;')}</pre>`,
          parts: [
            { label: '(a) How many confidence intervals are built?', answer: reps, tol: 0 },
            { label: '(b) What is the confidence level? (Enter as a decimal.)', answer: lv / 100 },
            { label: '(c) <code>mean(out)</code> should be close to…', answer: lv / 100, tol: 0.02 },
            { label: '(d) What does <code>out[, i] &lt;- L &lt;= ' + mu + ' &amp; U &gt;= ' + mu + '</code> record?', type: 'mc', choices: ['Whether interval i contains the true mean (1 = yes)', 'The sample mean of sample i', 'The margin of error', 'Whether the sample mean equals the true mean'], answer: 0 },
            { label: '(e) Why is <code>moe</code> computed once, outside the loop?', type: 'mc', choices: ['σ is known and n is fixed, so the MOE is the same every time', 'R requires it', 'Because the sample mean never changes'], answer: 0 },
          ],
          solution: String.raw`<ul><li>(a) The loop runs ${reps} times, one interval each.</li><li>(b) α = ${S.r(1 - lv / 100, 2)} → ${lv}%.</li>
<li>(c) About ${lv}% of intervals should capture μ = ${mu}, so ≈ ${lv / 100}.</li>
<li>(d) TRUE (1) when L ≤ ${mu} ≤ U.</li><li>(e) MOE = \(z_{\alpha/2}\sigma/\sqrt n\) uses only fixed quantities. (For a proportion it uses \(\hat p\), so it would go inside.)</li></ul>`,
          r: coverage(lv, n, reps, sigma, mu),
        };
      },
    ],
  });
})();
