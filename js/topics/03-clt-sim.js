// Section 3 — Simulating sampling distributions in R — Labs 9 & 10
(function () {
  const POPS = [
    { name: 'Uniform', code: (n) => `runif(n = ${n}, min = 2, max = 3)`, mu: 2.5, sd: 1 / Math.sqrt(12), sdTxt: '1/sqrt(12)', desc: 'Unif[2, 3]', skew: false },
    { name: 'Exponential', code: (n) => `rexp(n = ${n}, rate = 1/5)`, mu: 5, sd: 5, sdTxt: '5', desc: 'Exp(λ = 1/5)', skew: true },
    { name: 'Bernoulli', code: (n) => `rbinom(n = ${n}, size = 1, prob = 0.4)`, mu: 0.4, sd: Math.sqrt(0.24), sdTxt: 'sqrt(0.4 * (1 - 0.4))', desc: 'Bern(0.4)', skew: false },
    { name: 'Exponential', code: (n) => `rexp(n = ${n}, rate = 2)`, mu: 0.5, sd: 0.5, sdTxt: '0.5', desc: 'Exp(λ = 2)', skew: true },
    { name: 'Normal', code: (n) => `rnorm(n = ${n}, mean = 3, sd = 2)`, mu: 3, sd: 2, sdTxt: '2', desc: 'N(3, 2)', skew: false },
  ];
  const code = (pop, n, reps) => `set.seed(186)\nsample_size <- ${n}\nall_samples <- replicate(n = ${reps}, expr = ${pop.code('sample_size')})\nall_sample_means <- colMeans(all_samples)\nhist(all_sample_means, main = "Histogram of Sample Means")\nmean(all_sample_means)\nsd(all_sample_means)`;
  function gen(rng, first) {
    const pop = first ? POPS[0] : rng.pick(POPS);
    const n = first ? 40 : rng.pick([5, 10, 25, 40, 60, 100, 160]);
    const reps = first ? 1000 : rng.pick([500, 1000, 2000]);
    return {
      title: first ? 'Experiment One (Lab 9)' : `Simulating ${pop.desc}`,
      text: `<p>Read this R code (the population is ${pop.desc}, with mean ${S.r(pop.mu)} and SD ${S.r(pop.sd)}):</p><pre class="rcode">${code(pop, n, reps)}</pre>`,
      parts: [
        { label: '(a) How many rows does <code>all_samples</code> have?', answer: n, tol: 0 },
        { label: '(b) How many columns (= how many samples)?', answer: reps, tol: 0 },
        { label: '(c) What does each column of <code>all_samples</code> hold?', type: 'mc', choices: ['One sample of size sample_size', 'All values of one observation across samples', 'One sample mean', 'The population'], answer: 0 },
        { label: '(d) <code>mean(all_sample_means)</code> should be close to…', answer: pop.mu },
        { label: '(e) <code>sd(all_sample_means)</code> should be close to (theoretical standard error)…', answer: pop.sd / Math.sqrt(n) },
        { label: '(f) Would <code>hist(all_sample_means)</code> look bell-shaped?', type: 'mc', choices: ['Yes, roughly', 'No, it would still look like the population'], answer: pop.skew && n < 25 ? 1 : 0 },
      ],
      solution: String.raw`<ul>
<li>(a)–(c) <code>replicate()</code> returns a matrix: <b>each column is one sample</b>, the <b>number of rows is the sample size</b> (${n}), and there are ${reps} columns. <code>colMeans()</code> gives one mean per sample.</li>
<li>(d) The sampling distribution is centered at the population mean, ${S.r(pop.mu)}.</li>
<li>(e) \(\sigma/\sqrt n = ${S.r(pop.sd)}/\sqrt{${n}} = ${S.r(pop.sd / Math.sqrt(n))}\). In R: <code>${pop.sdTxt} / sqrt(sample_size)</code>.</li>
<li>(f) ${pop.skew && n < 25 ? `No: the population is skewed and n = ${n} is small, so the histogram of means is still visibly skewed. A skewed population needs a larger sample size.` : pop.skew ? `Yes: even though the population is skewed, n = ${n} is large enough for the CLT.` : `Yes: the population is symmetric, so the means look bell-shaped even for fairly small n.`}</li></ul>`,
      r: code(pop, n, reps) + `\n${pop.sdTxt} / sqrt(sample_size)`,
    };
  }
  TOPICS.push({
    id: 'clt-sim', num: 3, group: 'Central Limit Theorem',
    title: 'Simulating the CLT in R', hw: 'Labs 9 & 10 · replicate, colMeans, r-functions',
    lesson: String.raw`
<h3>d / p / q / r</h3>
${UI.table([['Letter', 'What it does', 'Examples'], ['d', 'pmf or pdf', 'dbinom(), dpois(), dunif()'], ['p', 'cumulative probability', 'pbinom(), punif(), pnorm()'], ['q', 'quantile', 'qbinom(), qunif(), qexp()'], ['r', 'random numbers', 'rbinom(), runif(), rexp(), rnorm()']])}
<p>Bernoulli is binomial with <code>size = 1</code>: <code>rbinom(n = 1, size = 1, prob = 0.4)</code>.</p>
<h3>The lab recipe</h3>
<pre class="rcode">set.seed(186)
sample_size &lt;- 40
## draw 1000 samples: each column is one sample, rows = sample size
all_samples &lt;- replicate(n = 1000, expr = runif(n = sample_size, min = 2, max = 3))
all_sample_means &lt;- colMeans(all_samples)   # one mean per column
hist(all_sample_means, main = "Histogram of the Sample Means")
mean(all_sample_means)          # 2.499  ≈ population mean 2.5
sd(all_sample_means)            # 0.0441
1 / sqrt(12) / sqrt(sample_size) # 0.0456 theoretical SE</pre>
<div class="keybox"><b>What to expect:</b> mean of the sample means ≈ \(\mu\); SD of the sample means ≈ \(\sigma/\sqrt n\); histogram ≈ bell-shaped. <b>Skewed populations</b> (exponential) need a larger \(n\) (5 is not enough, 40 is). Symmetric populations look normal even for small \(n\).</div>
<h3>Standardizing (Lab 9)</h3>
<p><code>Z &lt;- (X - 3) / 2</code> turns <code>X &lt;- rnorm(n = 3000, mean = 3, sd = 2)</code> into \(N(0, 1)\) data: centered at 0, SD 1.</p>
<div class="trap"><b>Traps:</b> (1) <code>hist(all_samples[, 1])</code> is <i>one sample</i>: it looks like the <b>population</b>, not normal. (2) <code>replicate(n = 1000, …)</code>: here <code>n</code> is the <b>number of samples</b>, while the <code>n</code> inside <code>runif(n = sample_size, …)</code> is the <b>sample size</b>. (3) Exponential: mean = SD = \(1/\lambda\).</div>`,
    problems: [(rng) => gen(rng, true), (rng) => gen(rng, false), (rng) => gen(rng, false)],
  });
})();
