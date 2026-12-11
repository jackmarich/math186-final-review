// Section 1 — Sampling distribution of the sample mean (CLT) — HW 10 Q3, lecture sleep & gas examples
(function () {
  const SC = [
    ['iPad app engagement time', 'minutes', 8.2, 1, 60], ['Gas price at a station', 'dollars', 4.59, 0.1, 16],
    ['Hours of sleep per night', 'hours', 7.2, 1.4, 60], ['Commute time', 'minutes', 28, 6, 45],
    ['Weekly screen time', 'hours', 36.9, 5, 40], ['Wait time at a clinic', 'minutes', 22, 8, 50],
    ['Phone battery life', 'hours', 12, 1.5, 36], ['Daily steps (thousands)', 'thousand steps', 7.4, 2.2, 64],
  ];
  const se = (sd, n) => sd / Math.sqrt(n);
  TOPICS.push({
    id: 'clt-mean', num: 1, group: 'Central Limit Theorem',
    title: 'Sampling Distribution of X̄', hw: 'HW 10 Q3 · lecture: sleep & gas-price examples',
    lesson: String.raw`
<h3>The Central Limit Theorem</h3>
<p>Suppose \(X\) has <b>any</b> distribution (known or unknown) with mean \(\mu_X\) and standard deviation \(\sigma_X\). If you draw random samples of size \(n\), then <b>as \(n\) increases</b>, the sample mean \(\bar X\) tends to be approximately normally distributed:</p>
<div class="keybox">\[\bar X \sim N\!\left(\mu_X,\ \frac{\sigma_X}{\sqrt n}\right) \qquad \mu_{\bar X} = \mu_X \qquad \sigma_{\bar X} = \frac{\sigma_X}{\sqrt n}\ \text{(the standard error of the mean)}\]</div>
<p>The sample mean is a <b>random variable</b> (it changes from sample to sample). Its center stays at \(\mu_X\), but its spread <b>shrinks as \(n\) grows</b>. The shape becomes more normal as \(n\) grows, whatever the population's shape. A skewed population needs a larger \(n\) before the bell shape appears.</p>
<h3>z-score for a sample mean</h3>
\[z = \frac{\bar x - \mu_X}{\sigma_X / \sqrt n}\]
<p>This measures how many <b>standard errors</b> the sample mean is from the population mean.</p>
<h3>In R: use the standard error as <code>sd =</code></h3>
${UI.table([['Question', 'R'], ['\\(P(\\bar X \\le a)\\)', '<code>pnorm(q = a, mean = μ, sd = σ/sqrt(n))</code>'], ['\\(P(\\bar X > a)\\)', '<code>1 - pnorm(q = a, mean = μ, sd = σ/sqrt(n))</code>'], ['\\(P(a < \\bar X < b)\\)', '<code>pnorm(b, …) - pnorm(a, …)</code>'], ['percentile of \\(\\bar X\\)', '<code>qnorm(p = …, mean = μ, sd = σ/sqrt(n))</code>']])}
<div class="example"><b>Worked example (lecture).</b> Students sleep an average of 7.2 hours with SD 1.4. A random sample of 60 students. Find \(P(7 < \bar X < 8.4)\).
<details class="ex"><summary>Show solution</summary>
<p>We don't know the population distribution, but by the CLT \(\bar X \sim N(7.2,\ 1.4/\sqrt{60})\).</p>
<pre class="rcode">pnorm(8.4, mean = 7.2, sd = 1.4/sqrt(60)) -
  pnorm(7, mean = 7.2, sd = 1.4/sqrt(60))
[1] 0.8657593</pre></details></div>
<div class="trap"><b>Traps:</b> (1) For a question about the <b>sample mean</b>, use \(\sigma/\sqrt n\), not \(\sigma\). For <b>one individual</b>, use plain \(\sigma\). (2) The reference sheet writes \(\bar X \sim N(\mu_X, \sigma_X^2/n)\) with the <b>variance</b>, but lecture writes the second slot as the <b>SD</b> \(\sigma_X/\sqrt n\). R's <code>sd =</code> always needs the SD. (3) "Spread decreases as \(n\) increases": quadrupling \(n\) halves the standard error.</div>`,
    problems: [
      // P1 — HW 10 Q3 (scaffolded)
      () => ({
        title: 'iPad app engagement (HW 10 Q3)',
        text: String.raw`<p>The average engagement time on an iPad app is 8.2 minutes with a standard deviation of 1 minute. A random sample of 60 users is taken. Work it step by step.</p>`,
        parts: [
          { label: '(a) The mean of the sample mean, \\(\\mu_{\\bar X}\\)', answer: 8.2 },
          { label: '(b) The standard error of the mean, \\(\\sigma_{\\bar X} = \\sigma/\\sqrt n\\)', answer: se(1, 60) },
          { label: '(c) The 90th percentile of \\(\\bar X\\)', answer: S.qnorm(0.9, 8.2, se(1, 60)) },
          { label: '(d) \\(P(8 < \\bar X < 8.5)\\)', answer: S.pnorm(8.5, 8.2, se(1, 60)) - S.pnorm(8, 8.2, se(1, 60)) },
          { label: '(e) What happens to the standard error if the sample size is 240 instead of 60?', type: 'mc', choices: ['It is cut in half', 'It is cut to a quarter', 'It doubles', 'It stays the same'], answer: 0 },
        ],
        solution: String.raw`<p>By the CLT, \(\bar X \sim N(8.2,\ 1/\sqrt{60})\).</p><ul>
<li>(a) \(\mu_{\bar X} = \mu_X = 8.2\) minutes.</li>
<li>(b) \(1/\sqrt{60} = ${S.r(se(1, 60))}\).</li>
<li>(c) <code>qnorm(p = 0.9, mean = 8.2, sd = 1/sqrt(60))</code> = ${S.r(S.qnorm(0.9, 8.2, se(1, 60)))}. Interpretation: 90% of all possible sample means (samples of 60 users) are at or below about 8.37 minutes.</li>
<li>(d) <code>pnorm(q = 8.5, …) - pnorm(q = 8, …)</code> = ${S.r(S.pnorm(8.5, 8.2, se(1, 60)) - S.pnorm(8, 8.2, se(1, 60)))}</li>
<li>(e) \(1/\sqrt{240} = 1/(2\sqrt{60})\): 4 times the sample size gives half the standard error.</li></ul>`,
        r: `1 / sqrt(60)\nqnorm(p = 0.9, mean = 8.2, sd = 1 / sqrt(60))\npnorm(q = 8.5, mean = 8.2, sd = 1 / sqrt(60)) -\n  pnorm(q = 8, mean = 8.2, sd = 1 / sqrt(60))`,
      }),
      // P2 — random scenario
      (rng) => {
        const [name, unit, mu, sd0, n0] = rng.pick(SC);
        const sd = sd0, n = rng.pick([n0, 25, 36, 49, 64, 100]);
        const s = se(sd, n);
        const r2 = (x) => Math.round(x * 100) / 100;
        const hi = r2(mu + s * rng.int(5, 20) / 10), lo = r2(mu - s * rng.int(5, 20) / 10), a = r2(mu - s * rng.int(3, 15) / 10);
        const pct = rng.pick([10, 25, 75, 90, 95]);
        const xbar = r2(mu + s * rng.pick([-2.4, -1.8, -1.2, 1.3, 1.7, 2.6]));
        const args = `mean = ${mu}, sd = ${sd}/sqrt(${n})`;
        return {
          title: name,
          text: `<p>${name} has an unknown distribution with mean ${mu} ${unit} and standard deviation ${sd} ${unit}. A random sample of ${n} is taken and \\(\\bar X\\) is the sample mean.</p>`,
          parts: [
            { label: '(a) The standard error of the mean', answer: s },
            { label: `(b) \\(P(\\bar X > ${hi})\\)`, answer: 1 - S.pnorm(hi, mu, s) },
            { label: `(c) \\(P(${lo} < \\bar X < ${hi})\\)`, answer: S.pnorm(hi, mu, s) - S.pnorm(lo, mu, s) },
            { label: `(d) The ${pct}th percentile of \\(\\bar X\\)`, answer: S.qnorm(pct / 100, mu, s) },
            { label: `(e) One sample has \\(\\bar x = ${xbar}\\). Its z-score`, answer: (xbar - mu) / s },
            { label: `(f) For comparison: \\(P(X < ${a})\\) for <b>one individual</b> (assume X is normal)`, answer: S.pnorm(a, mu, sd) },
          ],
          solution: String.raw`<p>By the CLT, \(\bar X \sim N(${mu},\ ${sd}/\sqrt{${n}})\), so \(\sigma_{\bar X} = ${S.r(s)}\).</p><ul>
<li>(a) \(${sd}/\sqrt{${n}} = ${S.r(s)}\)</li>
<li>(b) <code>1 - pnorm(q = ${hi}, ${args})</code> = ${S.r(1 - S.pnorm(hi, mu, s))}</li>
<li>(c) <code>pnorm(${hi}, …) - pnorm(${lo}, …)</code> = ${S.r(S.pnorm(hi, mu, s) - S.pnorm(lo, mu, s))}</li>
<li>(d) <code>qnorm(p = ${pct / 100}, ${args})</code> = ${S.r(S.qnorm(pct / 100, mu, s))}</li>
<li>(e) \(z = (${xbar} - ${mu}) / ${S.r(s)} = ${S.r((xbar - mu) / s)}\): the sample mean is ${S.r(Math.abs((xbar - mu) / s), 2)} standard errors ${xbar > mu ? 'above' : 'below'} the population mean.</li>
<li>(f) One individual uses \(\sigma = ${sd}\), not the standard error: <code>pnorm(${a}, mean = ${mu}, sd = ${sd})</code> = ${S.r(S.pnorm(a, mu, sd))}</li></ul>`,
          r: `${sd} / sqrt(${n})\n1 - pnorm(q = ${hi}, ${args})\npnorm(q = ${hi}, ${args}) - pnorm(q = ${lo}, ${args})\nqnorm(p = ${pct / 100}, ${args})\n(${xbar} - ${mu}) / (${sd} / sqrt(${n}))\npnorm(q = ${a}, mean = ${mu}, sd = ${sd})`,
        };
      },
      // P3 — reasoning
      (rng) => {
        const [name, unit, mu, sd] = rng.pick(SC);
        const n = rng.pick([16, 25, 36, 64, 100]), k = rng.pick([4, 9, 16]);
        const shape = rng.pick(['right-skewed', 'uniform']);
        return {
          title: 'CLT reasoning',
          text: `<p>${name}: population mean ${mu} ${unit}, standard deviation ${sd} ${unit}. Samples of size ${n}.</p>`,
          parts: [
            { label: '(a) The variance of \\(\\bar X\\)', answer: sd * sd / n },
            { label: `(b) If the sample size is multiplied by ${k}, the standard error is divided by…`, answer: Math.sqrt(k), tol: 0 },
            { label: '(c) True or false: the sample mean is a random variable.', type: 'mc', choices: ['True: it is a function of random variables and changes from sample to sample', 'False: it is a fixed number'], answer: 0 },
            { label: `(d) The population is ${shape}. Which sample size makes the normal approximation for \\(\\bar X\\) work best?`, type: 'mc', choices: ['n = 5', 'n = 40', 'It doesn\'t matter: the CLT works for any n'], answer: 1 },
            { label: '(e) As n increases, the sampling distribution of \\(\\bar X\\)…', type: 'mc', choices: ['gets more normal and less spread out, centered at μ', 'gets more spread out', 'moves its center toward 0', 'takes the shape of the population'], answer: 0 },
          ],
          solution: String.raw`<ul>
<li>(a) \(\sigma^2/n = ${sd}^2/${n} = ${S.r(sd * sd / n)}\) (this is the form on the reference sheet).</li>
<li>(b) \(\sigma/\sqrt{${k}n} = (\sigma/\sqrt n)/\sqrt{${k}}\), so it's divided by ${Math.sqrt(k)}.</li>
<li>(c) True. \(\bar X = (X_1 + \dots + X_n)/n\) is a function of random variables.</li>
<li>(d) n = 40. The CLT needs \(n\) large, and a ${shape === 'right-skewed' ? 'skewed population needs an even larger n' : 'symmetric population gets there faster, but bigger is still better'}.</li>
<li>(e) Center stays at \(\mu_X\), spread \(\sigma/\sqrt n\) shrinks, shape becomes more normal regardless of the population's shape.</li></ul>`,
          r: `${sd}^2 / ${n}\n${sd} / sqrt(${n}) / (${sd} / sqrt(${k} * ${n}))`,
        };
      },
    ],
  });
})();
