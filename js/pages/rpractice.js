window.Pages = window.Pages || {};
// R Practice: write real R code, run it with webR, and check the last value against R's own answer.
// Each problem gen(rng) returns:
//   {title, text, starter, ref, model?, mustUse?: [[alt, ...], ...], compare?: 'num'|'set'|'approx', tol?, explain, hint?}
//   ref   = R code whose last value is the correct answer (run inside local())
//   model = the solution code shown to the student (defaults to ref)
(function () {
  const vec = (a) => `c(${a.join(', ')})`;
  const pct = (p) => Math.round(p * 100);

  const SECTIONS = [
    {
      id: 'clt', title: 'CLT probabilities', src: 'HW 10 Q3–Q4',
      lesson: `<p>For a <b>sample mean</b>, put the standard error in <code>sd =</code>: <code>pnorm(q = a, mean = mu, sd = sigma / sqrt(n))</code>. For a <b>sample proportion</b>: <code>sd = sqrt(p * (1 - p) / n)</code>.</p>
<div class="keybox"><code>P(X̄ &gt; a)</code> → <code>1 - pnorm(...)</code> · <code>P(a &lt; X̄ &lt; b)</code> → <code>pnorm(b, ...) - pnorm(a, ...)</code> · percentile → <code>qnorm(p = ..., ...)</code></div>`,
      problems: [
        (rng) => {
          const mu = rng.pick([8.2, 7.2, 4.59]), sd = mu === 4.59 ? 0.1 : 1, n = rng.pick([16, 36, 60]), b = Number((mu + 0.3 * sd).toFixed(2));
          return {
            title: 'P(X̄ < b)',
            text: `<p>Population mean ${mu}, SD ${sd}, samples of n = ${n}. Write R code for \\(P(\\bar X &lt; ${b})\\).</p>`,
            starter: `# The SD of the sample mean is sigma / sqrt(n). Fill in:\npnorm(q = ___, mean = ___, sd = ___ / sqrt(___))`,
            ref: `pnorm(${b}, ${mu}, ${sd} / sqrt(${n}))`, model: `pnorm(q = ${b}, mean = ${mu}, sd = ${sd} / sqrt(${n}))`,
            mustUse: [['pnorm'], ['sqrt']], hint: `q = ${b}, mean = ${mu}, sd = ${sd} / sqrt(${n}).`,
            explain: `<p>By the CLT, \\(\\bar X \\sim N(${mu}, ${sd}/\\sqrt{${n}})\\).</p>`,
          };
        },
        (rng) => {
          const mu = rng.pick([28, 36.9, 22]), sd = rng.pick([5, 6, 8]), n = rng.pick([40, 50, 64]), pct = rng.pick([90, 95, 10]);
          return {
            title: 'A percentile of X̄',
            text: `<p>Population mean ${mu}, SD ${sd}, n = ${n}. Write R code for the ${pct}th percentile of the sample mean.</p>`,
            starter: `# your code here\n`, ref: `qnorm(${pct / 100}, ${mu}, ${sd} / sqrt(${n}))`, model: `qnorm(p = ${pct / 100}, mean = ${mu}, sd = ${sd} / sqrt(${n}))`,
            mustUse: [['qnorm']], hint: 'qnorm(p = ..., mean = ..., sd = standard error)',
            explain: `<p>Percentiles use <code>qnorm</code>; the SD is the standard error \\(${sd}/\\sqrt{${n}}\\).</p>`,
          };
        },
        (rng) => {
          const p = rng.pick([0.49, 0.35, 0.42]), n = rng.pick([300, 500, 400]), a = Number((p + rng.pick([0.02, 0.03, 0.04])).toFixed(2));
          return {
            title: 'P(p̂ > a)',
            text: `<p>p = ${p}, n = ${n}. Write R code for \\(P(\\hat p &gt; ${a})\\).</p>`,
            starter: `# your code here\n`, ref: `1 - pnorm(${a}, ${p}, sqrt(${p} * (1 - ${p}) / ${n}))`,
            model: `1 - pnorm(q = ${a}, mean = ${p}, sd = sqrt(${p} * (1 - ${p}) / ${n}))`,
            mustUse: [['pnorm'], ['sqrt']], hint: 'sd = sqrt(p * (1 - p) / n), and "greater than" uses 1 - pnorm.',
            explain: `<p>\\(\\hat p \\sim N(p, \\sqrt{p(1-p)/n})\\).</p>`,
          };
        },
      ],
    },
    {
      id: 'sim', title: 'Simulating the CLT', src: 'Labs 9 & 10',
      lesson: `<p>The lab recipe: draw many samples with <code>replicate()</code> (one sample per column), take <code>colMeans()</code>, then look at the mean and SD of the sample means.</p>
<div class="keybox"><code>set.seed(186)</code><br><code>all_samples &lt;- replicate(n = 1000, expr = runif(n = 40, min = 2, max = 3))</code><br><code>all_sample_means &lt;- colMeans(all_samples)</code><br><code>sd(all_sample_means)</code> ≈ \\(\\sigma/\\sqrt n\\)</div>
<p>With the same seed and the same code, R gives the exact same numbers, so your answer must match exactly. Keep the seed line first.</p>`,
      problems: [
        (rng) => {
          const n = rng.pick([20, 40, 60]);
          const code = (blank) => `set.seed(186)\nsample_size <- ${n}\nall_samples <- replicate(n = 1000, expr = runif(n = sample_size, min = 2, max = 3))\nall_sample_means <- ${blank ? '___' : 'colMeans'}(all_samples)\nmean(all_sample_means)`;
          return {
            title: 'Mean of the sample means',
            text: `<p>Simulate 1000 samples of size ${n} from Unif[2, 3] and find the mean of the sample means. Fill in the blank.</p>`,
            starter: code(true), ref: code(false), mustUse: [['replicate'], ['colMeans']],
            hint: 'Each column is a sample, so you want the mean of each column.',
            explain: '<p><code>colMeans</code> gives one mean per column (sample). The result should be close to the population mean 2.5.</p>',
          };
        },
        (rng) => {
          const n = rng.pick([5, 40, 160]);
          const code = `set.seed(1109)\nsample_size <- ${n}\nall_samples <- replicate(1000, expr = rexp(n = sample_size, rate = 1/5))\nall_sample_means <- colMeans(all_samples)\nsd(all_sample_means)`;
          return {
            title: 'SD of exponential sample means',
            text: `<p>Use <code>set.seed(1109)</code>. Simulate 1000 samples of size ${n} from Exp(rate = 1/5) with <code>replicate()</code> and <code>rexp()</code>, and return the SD of the sample means. (Theory: \\(5/\\sqrt{${n}} = ${(5 / Math.sqrt(n)).toFixed(4)}\\).)</p>`,
            starter: `set.seed(1109)\nsample_size <- ${n}\n`, ref: code, mustUse: [['replicate'], ['rexp'], ['colMeans'], ['sd']],
            hint: 'Same recipe as the lab: replicate(1000, expr = rexp(n = sample_size, rate = 1/5)), then colMeans, then sd.',
            explain: `<p>The SD of the sample means estimates the standard error \\(\\sigma/\\sqrt n = 5/\\sqrt{${n}}\\).</p>`,
          };
        },
        (rng) => {
          const n = rng.pick([100, 160, 250]);
          const code = `set.seed(1109)\nall_samples <- replicate(2000, expr = rbinom(n = ${n}, size = 1, prob = 0.4))\nall_sample_means <- colMeans(all_samples)\nmean(all_sample_means)`;
          return {
            title: 'Simulating p̂',
            text: `<p>With <code>set.seed(1109)</code>, simulate 2000 samples of size ${n} from Bern(0.4) using <code>rbinom</code> and return the mean of the sample proportions.</p>`,
            starter: `set.seed(1109)\n`, ref: code, mustUse: [['replicate'], ['rbinom'], ['colMeans']],
            hint: 'Bernoulli = rbinom with size = 1. Use replicate(2000, expr = ...).',
            explain: '<p>Each column is a sample of 0/1 values; its mean is \\(\\hat p\\). The average of the 2000 \\(\\hat p\\)s is close to p = 0.4.</p>',
          };
        },
      ],
    },
    {
      id: 'ci', title: 'Confidence intervals', src: 'HW 11, HW 12, lecture',
      lesson: `<p>Her pattern: <code>crit_val</code>, then <code>moe</code>, then <code>c(xbar - moe, xbar + moe)</code>. Your last line should print the interval (two numbers).</p>
<div class="keybox">z: <code>qnorm(p = 1 - alpha/2)</code> · t: <code>qt(p = 1 - alpha/2, df = n - 1)</code><br>mean: <code>moe &lt;- crit_val * sigma / sqrt(n)</code> (or <code>sd(dat)</code>) · proportion: <code>moe &lt;- crit_val * sqrt(phat * (1 - phat) / n)</code></div>`,
      problems: [
        (rng) => {
          const x = rng.pick([23.6, 68, 31.4]), s = rng.pick([7, 3, 9]), n = rng.pick([100, 36, 64]), a = rng.pick([0.1, 0.05]);
          return {
            title: 'z-interval',
            text: `<p>\\(\\bar x = ${x}\\), σ = ${s} (known), n = ${n}. Write R code for the ${100 - a * 100}% confidence interval.</p>`,
            starter: `xbar <- ${x}\ncrit_val <- qnorm(p = 1 - ___ / 2)\nmoe <- crit_val * ___ / sqrt(___)\nc(xbar - moe, xbar + moe)`,
            ref: `m <- qnorm(1 - ${a}/2) * ${s} / sqrt(${n}); c(${x} - m, ${x} + m)`,
            model: `xbar <- ${x}\ncrit_val <- qnorm(p = 1 - ${a} / 2)\nmoe <- crit_val * ${s} / sqrt(${n})\nc(xbar - moe, xbar + moe)`,
            mustUse: [['qnorm']], hint: `alpha = ${a}, sigma = ${s}, n = ${n}.`,
            explain: `<p>σ known → z. α = ${a} → <code>qnorm(1 - ${a}/2)</code>.</p>`,
          };
        },
        (rng) => {
          const dat = rng.pick([[8.6, 9.4, 7.9, 6.8, 8.3, 7.3, 9.2, 9.6, 8.7, 11.4, 10.3, 5.4, 8.1, 5.5, 6.9], [12.1, 9.8, 11.4, 10.2, 13.5, 8.9, 10.7, 12.8, 11.1, 9.5]]);
          const a = rng.pick([0.05, 0.1, 0.01]), v = `c(${dat.join(', ')})`;
          return {
            title: 't-interval from data',
            text: `<p>Write R code for a ${100 - a * 100}% CI for μ from these data (σ unknown, population normal).</p>`,
            starter: `dat <- ${v}\n`,
            ref: `d <- ${v}; m <- qt(1 - ${a}/2, length(d) - 1) * sd(d) / sqrt(length(d)); c(mean(d) - m, mean(d) + m)`,
            model: `dat <- ${v}\nxbar <- mean(dat)\ncrit_val <- qt(p = 1 - ${a}/2, df = ${dat.length - 1})\nmoe <- crit_val * sd(dat) / sqrt(${dat.length})\nc(xbar - moe, xbar + moe)`,
            mustUse: [['qt'], ['sd'], ['mean']], hint: `df = n − 1 = ${dat.length - 1}; use sd(dat).`,
            explain: '<p>σ unknown → t with df = n − 1 and s = <code>sd(dat)</code>.</p>',
          };
        },
        (rng) => {
          const n = rng.pick([400, 500, 1200]), x = Math.round(n * rng.pick([0.61, 0.8, 0.842])), a = rng.pick([0.1, 0.05]);
          return {
            title: 'CI for a proportion',
            text: `<p>${x} of ${n} said yes. Write R code for the ${100 - a * 100}% CI for p.</p>`,
            starter: `# your code here\n`,
            ref: `p <- ${x}/${n}; m <- qnorm(1 - ${a}/2) * sqrt(p * (1 - p) / ${n}); c(p - m, p + m)`,
            model: `phat <- ${x} / ${n}\ncrit_val <- qnorm(p = 1 - ${a}/2)\nmoe <- crit_val * sqrt(phat * (1 - phat) / ${n})\nc(phat - moe, phat + moe)`,
            mustUse: [['qnorm'], ['sqrt']], hint: 'phat <- x / n, then moe <- crit_val * sqrt(phat * (1 - phat) / n).',
            explain: '<p>Proportions use z and \\(\\hat p\\) in the standard error.</p>',
          };
        },
      ],
    },
    {
      id: 'tests', title: 'Test statistics & p-values by hand', src: 'HW 12 Q2, HW 13, lecture',
      lesson: `<p>Compute <code>tst.stat</code>, then the p-value from the tail in Hₐ.</p>
<div class="keybox">&gt;: <code>1 - pnorm(tst.stat)</code> / <code>1 - pt(tst.stat, df = n - 1)</code><br>&lt;: <code>pnorm(tst.stat)</code> / <code>pt(tst.stat, df = n - 1)</code><br>≠: <code>2 * (1 - pnorm(abs(tst.stat)))</code> / <code>2 * (1 - pt(abs(tst.stat), df = n - 1))</code></div>`,
      problems: [
        (rng) => {
          const [x, mu, s, n] = rng.pick([[16, 16.43, 0.8, 15], [46500, 50000, 8000, 28], [1000, 1200, 500, 40]]);
          return {
            title: 'Left-tailed z-test',
            text: `<p>H₀: μ = ${mu} vs Hₐ: μ &lt; ${mu}. σ = ${s} known, n = ${n}, \\(\\bar x = ${x}\\). Write R code for the p-value.</p>`,
            starter: `tst.stat <- (___ - ___) / (___ / sqrt(___))\n___(q = tst.stat)`,
            ref: `pnorm((${x} - ${mu}) / (${s} / sqrt(${n})))`, model: `tst.stat <- (${x} - ${mu}) / (${s} / sqrt(${n}))\npnorm(q = tst.stat)`,
            mustUse: [['pnorm']], hint: 'Left tail → pnorm(tst.stat), no "1 -".',
            explain: '<p>Hₐ: μ &lt; μ₀ → P(Z ≤ z).</p>',
          };
        },
        (rng) => {
          const dat = [65, 65, 70, 67, 66, 63, 63, 68, 72, 71], mu = rng.pick([65, 66]), alt = rng.pick(['>', '≠']);
          return {
            title: 't-test from data',
            text: `<p>Data: ${dat.join(', ')}. H₀: μ = ${mu} vs Hₐ: μ ${alt} ${mu}. Compute the p-value by hand (don't use t.test).</p>`,
            starter: `dat <- c(${dat.join(', ')})\nn <- length(dat)\n`,
            ref: `d <- c(${dat.join(', ')}); t <- (mean(d) - ${mu}) / (sd(d) / sqrt(10)); ${alt === '>' ? '1 - pt(t, 9)' : '2 * (1 - pt(abs(t), 9))'}`,
            model: `dat <- c(${dat.join(', ')})\nn <- length(dat)\ntst.stat <- (mean(dat) - ${mu}) / (sd(dat) / sqrt(n))\n${alt === '>' ? '1 - pt(tst.stat, df = n - 1)' : '2 * (1 - pt(abs(tst.stat), df = n - 1))'}`,
            mustUse: [['pt'], ['sd']], hint: 't = (xbar − μ0)/(s/√n), df = n − 1.',
            explain: '<p>σ unknown → t with df = 9.</p>',
          };
        },
        (rng) => {
          const [xA, nA, xB, nB] = rng.pick([[379, 973, 404, 1304], [183, 2231, 156, 2169]]);
          return {
            title: 'Two-proportion z-test',
            text: `<p>A: ${xA}/${nA}, B: ${xB}/${nB}. H₀: p_A = p_B vs Hₐ: p_A &gt; p_B. Compute the p-value with the pooled estimate.</p>`,
            starter: `phat_A <- ${xA} / ${nA}\nphat_B <- ${xB} / ${nB}\npC <- ___\n`,
            ref: `pc <- (${xA} + ${xB}) / (${nA} + ${nB}); z <- (${xA}/${nA} - ${xB}/${nB}) / sqrt(pc * (1 - pc) * (1/${nA} + 1/${nB})); 1 - pnorm(z)`,
            model: `phat_A <- ${xA} / ${nA}\nphat_B <- ${xB} / ${nB}\npC <- (${xA} + ${xB}) / (${nA} + ${nB})\ntst.stat <- (phat_A - phat_B) / sqrt(pC * (1 - pC) * (1 / ${nA} + 1 / ${nB}))\n1 - pnorm(tst.stat)`,
            mustUse: [['pnorm'], ['sqrt']], hint: 'pC = (xA + xB) / (nA + nB).',
            explain: '<p>Right tail → <code>1 - pnorm(tst.stat)</code>.</p>',
          };
        },
      ],
    },
    {
      id: 'rtests', title: 't.test & prop.test', src: 'Lab 12',
      lesson: `<p>These functions return a list. Pull out pieces with <code>$</code>: <code>$p.value</code>, <code>$statistic</code>, <code>$conf.int</code>, <code>$estimate</code>.</p>
<div class="keybox"><code>t.test(x = dat, mu = 14, alternative = "two.sided")$p.value</code><br><code>t.test(x = before, y = after, mu = 0, alternative = "greater", paired = TRUE)$statistic</code><br><code>prop.test(x = 53, n = 100, p = 0.5, correct = FALSE)$p.value</code></div>`,
      problems: [
        (rng) => {
          const mu = rng.pick([12, 18, 20]);
          return {
            title: 'One-sample t.test',
            text: `<p>Use <code>t.test</code> on <code>mtcars$mpg</code> to test H₀: μ = ${mu} vs a two-sided alternative. Return the p-value.</p>`,
            starter: `t.test(x = mtcars$mpg, mu = ___, alternative = "___")$p.value`,
            ref: `t.test(mtcars$mpg, mu = ${mu})$p.value`, model: `t.test(x = mtcars$mpg, mu = ${mu}, alternative = "two.sided")$p.value`,
            mustUse: [['t.test']], hint: `mu = ${mu}, alternative = "two.sided".`,
            explain: '<p><code>$p.value</code> pulls the p-value out of the test result.</p>',
          };
        },
        () => ({
          title: 'Paired t.test',
          text: `<p>Shot-put distances for the same 7 students: dominant = 30, 26, 34, 17, 19, 26, 20; weaker = 28, 14, 27, 18, 17, 26, 16. Test Hₐ: μ_d &gt; 0 (d = dominant − weaker) with <code>t.test</code>. Return the test statistic.</p>`,
          starter: `dominant <- c(30, 26, 34, 17, 19, 26, 20)\nweaker <- c(28, 14, 27, 18, 17, 26, 16)\n`,
          ref: `t.test(c(30, 26, 34, 17, 19, 26, 20), c(28, 14, 27, 18, 17, 26, 16), alternative = "greater", paired = TRUE)$statistic`,
          model: `dominant <- c(30, 26, 34, 17, 19, 26, 20)\nweaker <- c(28, 14, 27, 18, 17, 26, 16)\nt.test(x = dominant, y = weaker, mu = 0, alternative = "greater", paired = TRUE)$statistic`,
          mustUse: [['t.test']], hint: 'paired = TRUE, alternative = "greater", then $statistic.',
          explain: '<p>t = 2.1844 with df = 6.</p>',
        }),
        (rng) => {
          const [x, n, p] = rng.pick([[53, 100, 0.5], [130, 200, 0.6], [45, 150, 0.25]]);
          return {
            title: 'prop.test',
            text: `<p>${x} successes in ${n} trials. Test H₀: p = ${p} (two-sided) with <code>prop.test</code>, no continuity correction. Return the p-value.</p>`,
            starter: `# your code here\n`, ref: `prop.test(${x}, ${n}, p = ${p}, correct = FALSE)$p.value`,
            model: `prop.test(x = ${x}, n = ${n}, p = ${p}, alternative = "two.sided", correct = FALSE)$p.value`,
            mustUse: [['prop.test']], hint: 'Remember correct = FALSE.',
            explain: '<p>Same p-value as the hand z-test: X-squared = z².</p>',
          };
        },
      ],
    },
    {
      id: 'reg', title: 'lm: coefficients, predict, R²', src: 'HW 14, lecture',
      lesson: `<p><code>mod &lt;- lm(y ~ x)</code> (response first!). Then <code>mod$coefficients</code>, <code>predict(mod, newdata = data.frame(x = 25))</code>, <code>summary(mod)$r.squared</code>, <code>summary(mod)$sigma</code>.</p>`,
      problems: [
        () => ({
          title: 'Least squares coefficients',
          text: '<p>SCUBA data: depth x = 50, 60, …, 100 and dive time y = 80, 55, 45, 35, 25, 22. Fit the line and return the coefficients.</p>',
          starter: `x <- 5:10 * 10\ny <- c(80, 55, 45, 35, 25, 22)\nmod <- lm(___ ~ ___)\nmod$coefficients`,
          ref: `unname(coef(lm(c(80, 55, 45, 35, 25, 22) ~ c(50, 60, 70, 80, 90, 100))))`,
          model: `x <- 5:10 * 10\ny <- c(80, 55, 45, 35, 25, 22)\nmod <- lm(y ~ x)\nmod$coefficients`,
          mustUse: [['lm']], hint: 'lm(y ~ x): response on the left.',
          explain: '<p>\\(\\hat y = 127.24 - 1.114x\\).</p>',
        }),
        (rng) => {
          const x0 = rng.pick([25, 20, 30]);
          const x = '12, 14, 14, 15, 15, 16, 18, 22, 22, 24, 24, 26, 26, 27, 28, 30, 30, 33, 36', y = '35.53, 37.82, 36.90, 40.00, 38.00, 37.50, 41.00, 48.50, 47.00, 47.50, 46.20, 50.35, 49.13, 48.07, 50.90, 54.78, 54.32, 57.17, 57.45';
          return {
            title: 'Predict',
            text: `<p>Warehouse data (x = truss height, y = price). Predict the price for a truss height of ${x0} ft with <code>predict()</code>.</p>`,
            starter: `x <- c(${x})\ny <- c(${y})\nmod <- lm(y ~ x)\n`,
            ref: `xx <- c(${x}); yy <- c(${y}); m <- lm(yy ~ xx); unname(coef(m)[1] + coef(m)[2] * ${x0})`,
            model: `x <- c(${x})\ny <- c(${y})\nmod <- lm(y ~ x)\npredict(mod, newdata = data.frame(x = ${x0}))`,
            mustUse: [['predict']], hint: `newdata = data.frame(x = ${x0}): the column name must match x.`,
            explain: `<p>${x0} is inside 12–36, so it's interpolation.</p>`,
          };
        },
        () => ({
          title: 'R² two ways',
          text: '<p>Coffee data: x = 2.5, 3.9, 2.9, 2.4, 2.9, 0.8, 9.1, 2.7, 0.8, 0.7; y = 221, 167, 131, 191, 220, 297, 71, 172, 211, 300. Return R² (from <code>summary()</code> or as <code>cor()^2</code>).</p>',
          starter: `coffee_consumption <- c(2.5, 3.9, 2.9, 2.4, 2.9, 0.8, 9.1, 2.7, 0.8, 0.7)\ndeath_hd <- c(221, 167, 131, 191, 220, 297, 71, 172, 211, 300)\n`,
          ref: `cor(c(2.5, 3.9, 2.9, 2.4, 2.9, 0.8, 9.1, 2.7, 0.8, 0.7), c(221, 167, 131, 191, 220, 297, 71, 172, 211, 300))^2`,
          model: `coffee_consumption <- c(2.5, 3.9, 2.9, 2.4, 2.9, 0.8, 9.1, 2.7, 0.8, 0.7)\ndeath_hd <- c(221, 167, 131, 191, 220, 297, 71, 172, 211, 300)\nmod <- lm(death_hd ~ coffee_consumption)\nsummary(mod)$r.squared`,
          mustUse: [['lm', 'cor']], hint: 'summary(mod)$r.squared or cor(x, y)^2.',
          explain: '<p>R² = 0.6987: about 69.87% of the variation in deaths is explained by coffee consumption.</p>',
        }),
      ],
    },
    {
      id: 'cor', title: 'Correlation & outliers', src: 'Lab 13, HW 14',
      lesson: `<p><code>cor(x, y)</code>, <code>cor.test(x, y, alternative = "two.sided", conf.level = 0.95)</code>, and the outlier rule <code>abs(resid(mod)) &gt; 2 * summary(mod)$sigma</code>.</p>`,
      problems: [
        () => ({
          title: 'cor()',
          text: '<p>Find the correlation between <code>cars$speed</code> and <code>cars$dist</code>.</p>',
          starter: `___(cars$speed, cars$dist)`, ref: `cor(cars$speed, cars$dist)`, model: `cor(cars$speed, cars$dist)`,
          mustUse: [['cor']], hint: 'cor(x, y)', explain: '<p>r = 0.807: strong positive linear relationship. Order doesn\'t matter.</p>',
        }),
        (rng) => {
          const lv = rng.pick([0.95, 0.99]);
          return {
            title: 'cor.test p-value',
            text: `<p>Test whether mpg and qsec in <code>mtcars</code> are linearly correlated (two-sided, conf.level = ${lv}). Return the p-value.</p>`,
            starter: `# your code here\n`, ref: `cor.test(mtcars$qsec, mtcars$mpg)$p.value`,
            model: `cor.test(mtcars$qsec, mtcars$mpg, alternative = "two.sided", conf.level = ${lv})$p.value`,
            mustUse: [['cor.test']], hint: 'cor.test(...)$p.value',
            explain: `<p>p = 0.0171. ${lv === 0.99 ? 'At α = 0.01 that is <b>not</b> significant.' : 'At α = 0.05 it is significant.'}</p>`,
          };
        },
        () => ({
          title: 'Count outliers',
          text: '<p>Sparrow hawks: return = 74, 66, 81, 52, 73, 62, 52, 45, 62, 46, 60, 46, 38; new = 5, 6, 8, 11, 12, 15, 16, 17, 18, 18, 19, 20, 20. Fit <code>lm(new ~ return)</code> and return the <b>number</b> of outliers by the 2s rule.</p>',
          starter: `return <- c(74, 66, 81, 52, 73, 62, 52, 45, 62, 46, 60, 46, 38)\nnew <- c(5, 6, 8, 11, 12, 15, 16, 17, 18, 18, 19, 20, 20)\n`,
          ref: `0`,
          model: `return <- c(74, 66, 81, 52, 73, 62, 52, 45, 62, 46, 60, 46, 38)\nnew <- c(5, 6, 8, 11, 12, 15, 16, 17, 18, 18, 19, 20, 20)\nmod <- lm(new ~ return)\nsum(abs(resid(mod)) > 2 * summary(mod)$sigma)`,
          mustUse: [['lm'], ['resid'], ['sum']], hint: 'sum() of the TRUE/FALSE vector counts the TRUEs.',
          explain: '<p>2s = 7.334 and the largest |residual| is 5.869, so there are 0 outliers.</p>',
        }),
      ],
    },
    {
      id: 'bugs', title: 'Fix the bug', src: 'Common exam mistakes',
      lesson: `<p>Each problem gives you code that runs but gets the <b>wrong answer</b>. Find the mistake and fix it.</p>
<div class="trap"><b>1.</b> 95% CI with <code>qnorm(0.95)</code> instead of <code>qnorm(1 - 0.05/2)</code>.<br><b>2.</b> t with <code>df = n</code> instead of <code>n - 1</code>.<br><b>3.</b> The wrong tail for the p-value.<br><b>4.</b> σ instead of σ/√n for a sample mean.<br><b>5.</b> <code>lm(x ~ y)</code> instead of <code>lm(y ~ x)</code>.</div>`,
      problems: [
        (rng) => {
          const x = rng.pick([68, 23.6]), s = rng.pick([3, 7]), n = rng.pick([36, 100]);
          return {
            title: '95% critical value',
            text: `<p>This should be a 95% z-interval (\\(\\bar x = ${x}\\), σ = ${s}, n = ${n}). Fix it.</p>`,
            starter: `crit_val <- qnorm(p = 0.95)\nmoe <- crit_val * ${s} / sqrt(${n})\nc(${x} - moe, ${x} + moe)`,
            ref: `m <- qnorm(0.975) * ${s} / sqrt(${n}); c(${x} - m, ${x} + m)`,
            model: `crit_val <- qnorm(p = 1 - 0.05/2)\nmoe <- crit_val * ${s} / sqrt(${n})\nc(${x} - moe, ${x} + moe)`,
            mustUse: [['qnorm']], hint: 'α = 0.05 is split into two tails: 1 − α/2 = 0.975.',
            explain: '<p>95% → α = 0.05 → the 97.5th percentile, 1.96 (not 1.645).</p>',
          };
        },
        (rng) => {
          const n = rng.pick([15, 20, 34]);
          return {
            title: 'Degrees of freedom',
            text: `<p>A 90% t critical value for a sample of n = ${n}. Fix the code.</p>`,
            starter: `qt(p = 1 - 0.1/2, df = ${n})`, ref: `qt(0.95, ${n - 1})`, model: `qt(p = 1 - 0.1/2, df = ${n} - 1)`,
            mustUse: [['qt']], hint: 'df = n − 1', explain: '<p>One-sample t uses n − 1 degrees of freedom.</p>',
          };
        },
        () => ({
          title: 'Wrong tail',
          text: '<p>HW 12 Q2 (tires): H₀: μ = 50000 vs Hₐ: μ &lt; 50000, \\(\\bar x\\) = 46500, σ = 8000, n = 28. This p-value is wrong. Fix it.</p>',
          starter: `tst.stat1 <- (46500 - 50000) / (8000 / sqrt(28))\n1 - pnorm(q = tst.stat1)`,
          ref: `pnorm((46500 - 50000) / (8000 / sqrt(28)))`, model: `tst.stat1 <- (46500 - 50000) / (8000 / sqrt(28))\npnorm(q = tst.stat1)`,
          mustUse: [['pnorm']], hint: 'Hₐ is "<", so the p-value is the LEFT tail.',
          explain: '<p>p = 0.0103 &lt; 0.05 → reject H₀. (The posted key used the right tail and got 0.9897.)</p>',
        }),
      ],
    },
  ];


  const TABVARS = [['cyl', 'number of cylinders'], ['gear', 'number of forward gears'], ['carb', 'number of carburetors'], ['am', 'transmission: 0 = automatic, 1 = manual'], ['vs', 'engine shape: 0 = V-shaped, 1 = straight']];

  function mkSets(rng) {
    const N = rng.int(8, 12);
    const S = Array.from({ length: N }, (_, i) => i + 1);
    let A, B, U;
    do {
      A = rng.shuffle(S).slice(0, rng.int(3, 5)).sort((a, b) => a - b);
      B = rng.shuffle(S).slice(0, rng.int(3, 5)).sort((a, b) => a - b);
      U = new Set([...A, ...B]);
    } while (!A.some((x) => B.includes(x)) || !A.some((x) => !B.includes(x)) || U.size >= N);
    return { S, A, B };
  }
  function mkPmf(rng) {
    const k = rng.int(4, 5), start = rng.pick([0, 0, 1]);
    const x = Array.from({ length: k }, (_, i) => start + i);
    const px = S.randPmf(rng, k).map((v) => v / 100);
    return { x, px };
  }
  function pmfHtml(x, px) {
    return UI.table([['x', ...x], ['P(X = x)', ...px.map((v) => v.toFixed(2))]]);
  }

  // ---------- running + checking ----------
  const stripComments = (code) => code.split('\n').map((l) => l.replace(/#.*$/, '')).join('\n');
  function missingFns(code, groups) {
    const c = stripComments(code);
    return (groups || []).filter((g) => !g.some((fn) => new RegExp('(^|[^\\w.])' + fn.replace('.', '\\.') + '\\s*\\(').test(c)));
  }
  async function toPlain(robj) {
    const js = await robj.toJs();
    if (!js || !('values' in js) || !Array.isArray(js.values)) return { kind: 'other' };
    const t = js.type;
    if (t === 'character') return { kind: 'chr', values: js.values };
    if (t === 'double' || t === 'integer' || t === 'logical') return { kind: 'num', values: js.values.map((v) => (v === true ? 1 : v === false ? 0 : v == null ? NaN : Number(v))) };
    return { kind: 'other' };
  }
  function same(got, want, prob) {
    const mode = prob.compare || 'num';
    if (got.kind === 'other') return { ok: false, msg: 'The last line of your code should give a number (or a vector). Make your answer the last line.' };
    if (mode === 'set') {
      const g = new Set(got.values.map(String)), w = new Set(want.values.map(String));
      if (g.size !== w.size || [...w].some((x) => !g.has(x))) return { ok: false };
      return { ok: true };
    }
    if (got.kind !== 'num') return { ok: false, msg: 'Your last line gave text, but this answer should be a number.' };
    if (mode === 'approx') {
      if (got.values.length !== 1) return { ok: false, msg: 'Your last line should give a single estimate, like mean(rolls == 6).' };
      const v = got.values[0];
      if (!(v >= 0 && v <= 1)) return { ok: false, msg: 'A probability estimate should be between 0 and 1.' };
      return { ok: Math.abs(v - want.values[0]) <= prob.tol, close: true };
    }
    if (got.values.length !== want.values.length) return { ok: false, msg: `Your last line gave ${got.values.length} value${got.values.length === 1 ? '' : 's'}, but the answer has ${want.values.length}.` };
    const ok = got.values.every((v, i) => Math.abs(v - want.values[i]) <= Math.max(1e-6, 1e-6 * Math.abs(want.values[i])));
    return { ok };
  }
  const fmt = (r) => (r.kind === 'num' ? r.values.map((v) => +Number(v).toPrecision(7)).join('  ') : r.kind === 'chr' ? r.values.join('  ') : '');

  async function runUser(webR, code, out) {
    await webR.evalRVoid('rm(list = ls(envir = globalenv()), envir = globalenv())');
    const shelter = await new webR.Shelter();
    try {
      const res = await shelter.captureR(code, { withAutoprint: true, captureStreams: true, captureConditions: false, captureGraphics: false });
      out.innerHTML = '';
      for (const line of res.output) {
        const span = document.createElement('span');
        if (line.type === 'stderr') span.className = 'err';
        span.textContent = line.data + '\n';
        out.append(span);
      }
      if (!res.output.length) out.textContent = '(no output: put your answer on the last line, without assigning it, to see it printed)';
      const errLine = res.output.find((l) => l.type === 'stderr' && /^Error/.test(l.data));
      if (errLine) return { error: errLine.data };
      return { value: await toPlain(res.result) };
    } catch (err) {
      out.innerHTML = '';
      const span = document.createElement('span');
      span.className = 'err';
      span.textContent = 'Error: ' + (err.message || err);
      out.append(span);
      return { error: err.message || String(err) };
    } finally {
      shelter.purge();
    }
  }
  async function runRef(webR, ref) {
    const shelter = await new webR.Shelter();
    try {
      const res = await shelter.captureR(`local({\n${ref}\n})`, { withAutoprint: false, captureStreams: true, captureConditions: false, captureGraphics: false });
      return await toPlain(res.result);
    } finally {
      shelter.purge();
    }
  }

  function codeCard(opts) {
    const h = UI.h;
    const card = h('section', { class: 'card problem' });
    let seed = Math.floor(Math.random() * 1e9);
    function render() {
      card.innerHTML = '';
      const prob = opts.gen(S.rng(seed));
      card.append(h('div', { class: 'problem-head' },
        h('span', { class: 'pill ' + opts.pillClass }, opts.label),
        h('h3', {}, prob.title),
        h('button', { class: 'btn ghost small', title: 'Same type of problem, new numbers', onclick: () => { seed = Math.floor(Math.random() * 1e9); render(); } }, '↻ New numbers')));
      card.append(h('div', { class: 'prompt', html: prob.text }));
      const ta = h('textarea', { class: 'rcode-in', spellcheck: 'false', autocapitalize: 'off', autocomplete: 'off', rows: Math.max(4, prob.starter.split('\n').length + 1) });
      ta.value = prob.starter;
      const out = h('pre', { class: 'rout' }, '');
      const status = h('span', { class: 'muted small' }, '');
      const fb = h('div', { class: 'feedback' });
      const sol = h('div', { class: 'solution hidden' });
      let attempts = 0, busy = false;
      const runBtn = h('button', { class: 'btn ghost', onclick: () => go(false) }, '▶ Run');
      const checkBtn = h('button', { class: 'btn primary', onclick: () => go(true) }, '✓ Run & check');
      const hintBtn = prob.hint ? h('button', { class: 'btn ghost small', onclick: () => { hintBox.classList.toggle('hidden'); UI.math(hintBox); } }, '💡 Hint') : null;
      const hintBox = h('div', { class: 'keybox hidden', html: prob.hint || '' });
      ta.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); go(true); }
        if (e.key === 'Tab' && !e.shiftKey) { e.preventDefault(); const s = ta.selectionStart; ta.setRangeText('  ', s, ta.selectionEnd, 'end'); }
      });

      function showSolution(want) {
        sol.innerHTML = '';
        sol.append(h('h4', {}, 'Solution'), h('div', { html: prob.explain }), UI.rBlock(prob.model || prob.ref));
        if (want && prob.compare !== 'approx') sol.append(h('p', { class: 'muted small' }, 'R gives: ' + fmt(want)));
        sol.classList.remove('hidden');
        UI.math(sol);
      }

      async function go(check) {
        if (busy) return;
        if (!stripComments(ta.value).trim()) { fb.textContent = 'Write some R code first.'; return; }
        if (/___/.test(stripComments(ta.value))) { fb.textContent = 'Replace each ___ with a value first.'; return; }
        busy = true; runBtn.disabled = checkBtn.disabled = true;
        fb.textContent = ''; card.classList.remove('right', 'wrong');
        try {
          const webR = await RRun.getWebR((m) => (status.textContent = m));
          status.textContent = 'Running…';
          const r = await runUser(webR, ta.value, out);
          status.textContent = '';
          if (!check) return;
          attempts++;
          let want = null;
          if (r.error) {
            fb.textContent = '✗ Your code gave an error (see above). Fix it and try again. ';
            card.classList.add('wrong');
          } else {
            want = await runRef(webR, prob.ref);
            const cmp = same(r.value, want, prob);
            const missing = missingFns(ta.value, prob.mustUse);
            if (cmp.ok && missing.length) {
              fb.textContent = `Right value, but write it with ${missing.map((g) => g.map((f) => f + '()').join(' or ')).join(' and ')}. On the exam you need the R code, not just the number.`;
              card.classList.add('wrong');
            } else if (cmp.ok) {
              fb.textContent = cmp.close ? '✓ Correct. Your estimate is close to the true probability.' : '✓ Correct!';
              card.classList.add('right');
              showSolution(want);
              if (opts.onSolved) opts.onSolved();
            } else {
              fb.textContent = '✗ ' + (cmp.msg || 'Not quite. The value doesn\'t match.') + (attempts >= 2 ? ' The solution is below.' : prob.hint ? ' Try the hint.' : '');
              card.classList.add('wrong');
            }
          }
          if (attempts >= 2 && sol.classList.contains('hidden')) showSolution(want);
        } catch (err) {
          status.textContent = 'Could not load R in this browser: ' + (err.message || err) + '. Try Chrome, Edge, Safari, or Firefox (desktop works best).';
        } finally {
          busy = false; runBtn.disabled = checkBtn.disabled = false;
        }
      }

      card.append(ta, h('div', { class: 'actions' }, checkBtn, runBtn, hintBtn, status), hintBox, out, fb, sol);
      UI.math(card);
    }
    render();
    return card;
  }

  Pages.rpractice = function (id) {
    const h = UI.h;
    const root = h('div');
    const key = (sid) => 'R:' + sid;
    if (!id) {
      const total = SECTIONS.reduce((s, sec) => s + [0, 1, 2].filter((i) => UI.progress(key(sec.id))[i]).length, 0);
      root.append(h('h1', {}, 'R Practice'),
        h('p', {}, 'Write the R code yourself. It runs as real R in your browser, and the site checks your result against R\'s own answer. Same plan as the topics: Problem 1 teaches the pattern (with blanks to fill in), and Problems 2 and 3 prove you can write it from scratch.'),
        h('p', { class: 'muted small' }, `Progress: ${total} / ${SECTIONS.length * 3} solved · R downloads once (about 20 MB) the first time you press Run.`));
      const grid = h('div', { class: 'grid' });
      SECTIONS.forEach((sec, i) => {
        const pr = UI.progress(key(sec.id));
        grid.append(h('a', { class: 'tcard', href: '#/rpractice/' + sec.id },
          h('div', { class: 'num' }, `R skill ${i + 1}`), h('h3', {}, sec.title), h('div', { class: 'hw' }, sec.src),
          h('div', { class: 'dots' }, [0, 1, 2].map((j) => h('span', { class: 'dot' + (pr[j] ? ' on' : '') })))));
      });
      root.append(grid);
      return root;
    }
    const idx = SECTIONS.findIndex((s) => s.id === id);
    const sec = SECTIONS[idx];
    if (!sec) return h('div', {}, h('p', {}, 'Section not found. '), h('a', { href: '#/rpractice' }, 'Back to R Practice'));
    const unlocked = UI.load('unlocked', {});
    root.append(h('div', { class: 'crumbs' }, h('a', { href: '#/rpractice' }, '← All R skills')),
      h('h1', {}, sec.title), h('p', { class: 'muted' }, 'From: ' + sec.src),
      h('div', { class: 'step-head' }, h('span', { class: 'pill learn' }, 'Step 1'), h('h2', {}, 'Learn the pattern')),
      h('section', { class: 'card lesson', html: sec.lesson }),
      h('p', { class: 'muted small' }, 'Tip: press Ctrl/Cmd + Enter in the code box to run & check.'));
    const steps = [];
    const mastered = h('div', { class: 'mastered hidden' }, '🏆 R skill mastered!');
    function refresh() {
      const pr = UI.progress(key(sec.id));
      steps.forEach((s, i) => {
        const open = i === 0 || pr[i - 1] || pr[i] || (unlocked[key(sec.id)] || 0) >= i;
        s.wrap.classList.toggle('locked', !open);
        s.cover.classList.toggle('hidden', open);
      });
      mastered.classList.toggle('hidden', !(pr[0] && pr[1] && pr[2]));
    }
    const labels = [['learn', 'Problem 1 · Fill in the blanks'], ['prove', 'Problem 2 · Write it yourself'], ['prove', 'Problem 3 · Prove it again']];
    sec.problems.forEach((gen, i) => {
      if (i === 1) root.append(h('div', { class: 'step-head' }, h('span', { class: 'pill prove' }, 'Step 2'), h('h2', {}, 'Prove you can write it')));
      const lbl = sec.id === 'bugs' ? ['Problem 1 · Fix it', 'Problem 2 · Fix it', 'Problem 3 · Fix it'][i] : labels[i][1];
      const card = codeCard({ label: lbl, pillClass: labels[i][0], gen, onSolved: () => { UI.setProgress(key(sec.id), i, true); refresh(); } });
      const cover = h('div', { class: 'lock-cover' }, h('div', {}, '🔒 Solve the problem above first.'),
        h('button', { class: 'btn ghost small', onclick: () => { unlocked[key(sec.id)] = Math.max(unlocked[key(sec.id)] || 0, i); UI.save('unlocked', unlocked); refresh(); } }, 'Unlock anyway'));
      const wrap = h('div', {}, card, cover);
      steps.push({ wrap, cover });
      root.append(wrap);
    });
    root.append(mastered);
    const nav = h('div', { class: 'btn-row', style: 'margin-top:24px;justify-content:space-between' });
    nav.append(idx > 0 ? h('a', { class: 'btn ghost', href: '#/rpractice/' + SECTIONS[idx - 1].id }, '← ' + SECTIONS[idx - 1].title) : h('span'));
    nav.append(idx < SECTIONS.length - 1 ? h('a', { class: 'btn primary', href: '#/rpractice/' + SECTIONS[idx + 1].id }, SECTIONS[idx + 1].title + ' →') : h('a', { class: 'btn primary', href: '#/exam' }, 'Take the practice exam →'));
    root.append(nav);
    refresh();
    return root;
  };
  Pages.rpractice.SECTIONS = SECTIONS; // exposed for testing
  Pages.rpractice._internals = { runRef, toPlain, same, missingFns };
})();
