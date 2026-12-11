window.Pages = window.Pages || {};
Pages.formulas = function () {
  const h = UI.h;
  const ITEMS = [
    ['Confidence intervals (ON the reference sheet)', 'confidence interval margin of error critical value mean proportion z t', UI.table([
      ['', 'Mean (μ)', 'Proportion (p)'],
      ['Distribution', 'Normal / t', 'Normal'],
      ['Critical value', '\\(z_{\\alpha/2}\\) or \\(t_{\\alpha/2,n-1}\\)', '\\(z_{\\alpha/2}\\)'],
      ['Margin of error', '\\(z_{\\alpha/2}(\\sigma/\\sqrt n)\\) / \\(t_{\\alpha/2,n-1}(s/\\sqrt n)\\)', '\\(z_{\\alpha/2}\\sqrt{\\hat p(1-\\hat p)/n}\\)'],
      ['Point estimate', '\\(\\bar X\\)', '\\(\\hat p\\)'],
      ['Interval', '\\(\\bar X \\pm z_{\\alpha/2}(\\sigma/\\sqrt n)\\) / \\(t_{\\alpha/2,n-1}(s/\\sqrt n)\\)', '\\(\\hat p \\pm z_{\\alpha/2}\\sqrt{\\hat p(1-\\hat p)/n}\\)']])],
    ['Test statistics (ON the reference sheet)', 'hypothesis test statistic z t welch paired two proportions correlation', UI.table([
      ['Test', 'Statistic', 'Distribution'],
      ['One-sample mean (σ known)', '\\(z = \\dfrac{\\bar x - \\mu_0}{\\sigma/\\sqrt n}\\)', '\\(N(0,1)\\)'],
      ['One-sample mean (σ unknown)', '\\(t = \\dfrac{\\bar x - \\mu_0}{s/\\sqrt n}\\)', '\\(t_{n-1}\\)'],
      ['One-sample proportion', '\\(z = \\dfrac{\\hat p - p_0}{\\sqrt{p_0(1-p_0)/n}}\\)', '\\(N(0,1)\\)'],
      ['Two-sample means', '\\(t = \\dfrac{(\\bar x_1 - \\bar x_2) - (\\mu_1 - \\mu_2)}{\\sqrt{s_1^2/n_1 + s_2^2/n_2}}\\)', 'approx. t (Welch), Welch–Satterthwaite df'],
      ['Paired', '\\(t = \\dfrac{\\bar x_d - \\mu_d}{s_d/\\sqrt n}\\)', '\\(t_{n-1}\\)'],
      ['Two proportions', '\\(z = \\dfrac{(\\hat p_A - \\hat p_B) - 0}{\\sqrt{p_c(1-p_c)(1/n_A + 1/n_B)}}\\), \\(p_c = \\dfrac{x_A + x_B}{n_A + n_B}\\)', '\\(N(0,1)\\)'],
      ['Correlation', '\\(t = \\dfrac{r\\sqrt{n-2}}{\\sqrt{1-r^2}}\\)', '\\(t_{n-2}\\)']])],
    ['P-values (ON the reference sheet)', 'p-value tail greater less two sided pnorm pt', UI.table([
      ['Hₐ', 'P-value', 'R (z / t)'],
      ['>', '\\(P(Z \\ge z)\\) / \\(P(T \\ge t)\\)', '<code>1 - pnorm(z)</code> / <code>1 - pt(t, df)</code>'],
      ['<', '\\(P(Z \\le z)\\) / \\(P(T \\le t)\\)', '<code>pnorm(z)</code> / <code>pt(t, df)</code>'],
      ['≠', '\\(2P(Z \\ge |z|)\\) / \\(2P(T \\ge |t|)\\)', '<code>2 * (1 - pnorm(abs(z)))</code> / <code>2 * (1 - pt(abs(t), df))</code>']]) + '<p class="muted small">The R column is NOT on the sheet.</p>'],
    ['Central Limit Theorem (ON the reference sheet)', 'clt central limit theorem sampling distribution mean proportion standard error', String.raw`\[\bar X \sim N\!\left(\mu_X, \frac{\sigma_X^2}{n}\right) \qquad \hat p \sim N\!\left(p, \sqrt{\frac{p(1-p)}{n}}\right)\]<div class="trap">The sheet writes \(\bar X\)'s second parameter as the <b>variance</b> \(\sigma^2/n\) but \(\hat p\)'s as the <b>SD</b>. Lecture writes \(\bar X \sim N(\mu_X, \sigma_X/\sqrt n)\). In R, <code>sd =</code> always takes the SD: \(\sigma/\sqrt n\).</div>`],
    ['Conditions (memorize)', 'conditions assumptions np 10 normal independent', UI.table([
      ['Procedure', 'Conditions'],
      ['CLT for \\(\\hat p\\)', '\\(np \\ge 10\\), \\(n(1-p) \\ge 10\\)'],
      ['z-interval / z-test for μ', 'σ known; population normal or n large (CLT); independent random sample'],
      ['t-interval / t-test for μ', 'σ unknown; population approx. normal or n large (n ≥ 40)'],
      ['CI for p', '\\(n\\hat p \\ge 10\\), \\(n(1-\\hat p) \\ge 10\\)'],
      ['Test for p', '\\(np_0 \\ge 10\\), \\(n(1-p_0) \\ge 10\\)'],
      ['Two-sample t', 'Independent SRSs; normal populations if n small'],
      ['Paired t', 'Differences normal or many pairs'],
      ['Two proportions', 'Independent SRSs; each sample ≥ 10 successes and ≥ 10 failures'],
      ['Regression / correlation', 'Linearity, normality, constant variance, independence (+ random sample)']])],
    ['Critical values & R (memorize)', 'qnorm qt critical value 90 95 99 percentile', UI.table([['Confidence', 'α', '\\(z_{\\alpha/2}\\)', 'R'], ['90%', '0.10', '1.645', '<code>qnorm(p = 1 - 0.1/2)</code>'], ['95%', '0.05', '1.960', '<code>qnorm(p = 1 - 0.05/2)</code>'], ['98%', '0.02', '2.326', '<code>qnorm(p = 1 - 0.02/2)</code>'], ['99%', '0.01', '2.576', '<code>qnorm(p = 1 - 0.01/2)</code>']]) + '<p>t: <code>qt(p = 1 - alpha/2, df = n - 1)</code>. Sample size: \\(n = z_{\\alpha/2}^2\\sigma^2/b^2\\), round up.</p>'],
    ['Five steps of a hypothesis test (memorize)', 'five steps hypothesis conclusion template reject', '<ol><li>Formulate hypotheses (H₀ has "=", Hₐ never does)</li><li>Check assumptions</li><li>Compute the observed test statistic</li><li>Compute the p-value</li><li>Reach a conclusion: "Since α > p-value, reject H₀." + "At the α% level of significance, from the sample data, there is (not) sufficient evidence to conclude that [Hₐ in context]."</li></ol>'],
    ['CI interpretation (memorize)', 'interpret confidence interval template', '<p>"We are 100(1 − α)% confident that the population parameter lies between L and U." Values inside are reasonable; values outside are not.</p><p>Margin of error grows with confidence level and σ, shrinks with n.</p>'],
    ['Regression formulas (memorize)', 'regression least squares slope intercept residual sse r squared', String.raw`<p>\(\hat\beta_1 = S_{xy}/S_{xx}\), \(\hat\beta_0 = \bar y - \hat\beta_1 \bar x\), \(e_i = y_i - \hat y_i\), \(SSE = \sum e_i^2\), \(s = \sqrt{SSE/(n-2)}\)</p><p>\(R^2 = 1 - SSE/SST = r^2\); \(r = S_{xy}/\sqrt{S_{xx}S_{yy}}\); slope test \(t = \hat\beta_1/S_{\hat\beta_1}\), df = n − 2; outlier if \(|e_i| > 2s\).</p>`],
    ['Regression R (memorize)', 'lm summary predict resid cor cor.test', '<pre class="rcode">mod &lt;- lm(y ~ x)\nsummary(mod)                        # coefficients, t, p, R-squared, s\nmod$coefficients\npredict(mod, newdata = data.frame(x = 25))\nresid(mod)\nsummary(mod)$r.squared; summary(mod)$sigma\ncor(x, y)\ncor.test(x, y, alternative = "two.sided", conf.level = 0.95)\nplot(mod, which = 1); plot(mod, which = 2)</pre>'],
    ['Test R functions (memorize)', 't.test prop.test paired', '<pre class="rcode">t.test(x = dat, mu = 14, alternative = "two.sided", conf.level = 0.95)\nt.test(x = g1, y = g2, mu = 0, paired = FALSE)       # Welch\nt.test(x = before, y = after, mu = 0, paired = TRUE) # paired\nprop.test(x = 53, n = 100, p = 0.5, correct = FALSE)\nprop.test(x = c(xA, xB), n = c(nA, nB), correct = FALSE)</pre>'],
  ];

  const root = h('div');
  const search = h('input', { class: 'fsearch rin', placeholder: 'Search formulas… (e.g. "paired", "p-value", "r squared")' });
  const list = h('div');
  ITEMS.forEach(([title, kw, body]) => {
    list.append(h('section', { class: 'card fitem', 'data-k': (title + ' ' + kw).toLowerCase() }, h('h3', {}, title), h('div', { html: body })));
  });
  search.addEventListener('input', () => {
    const q = search.value.toLowerCase().trim();
    list.querySelectorAll('.fitem').forEach((el) => el.classList.toggle('hidden', q && !q.split(/\s+/).every((w) => el.dataset.k.includes(w))));
  });
  root.append(h('h1', {}, 'Formula Sheet'),
    h('p', { class: 'muted' }, 'The first four cards match the official final-exam reference sheet. Cards marked "memorize" are NOT on the sheet.'),
    search, list,
    h('div', { class: 'btn-row' }, h('button', { class: 'btn ghost', onclick: () => window.print() }, '🖨 Print')));
  return root;
};
