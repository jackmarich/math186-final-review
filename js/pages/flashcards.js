window.Pages = window.Pages || {};
Pages.flashcards = function () {
  const h = UI.h;
  const CARDS = [
    ['CLT', 'State the Central Limit Theorem', 'For X with <b>any</b> distribution (mean \\(\\mu_X\\), SD \\(\\sigma_X\\)), as the sample size n increases, \\(\\bar X\\) is approximately \\(N(\\mu_X, \\sigma_X/\\sqrt n)\\).'],
    ['CLT', 'Standard error of the mean', '\\(\\sigma_{\\bar X} = \\sigma_X/\\sqrt n\\)'],
    ['CLT', 'Sampling distribution of \\(\\hat p\\) + conditions', '\\(\\hat p \\sim N(p, \\sqrt{p(1-p)/n})\\) when \\(np \\ge 10\\) and \\(n(1-p) \\ge 10\\).'],
    ['CLT', 'z-score for a sample mean', '\\(z = \\dfrac{\\bar x - \\mu_X}{\\sigma_X/\\sqrt n}\\): how many standard errors \\(\\bar x\\) is from μ.'],
    ['CLT', 'What happens to the sampling distribution of \\(\\bar X\\) as n grows?', 'Center stays at μ, spread \\(\\sigma/\\sqrt n\\) shrinks, shape gets more normal.'],
    ['CLT', 'Skewed population: small or large n needed?', 'Larger n. Symmetric populations look normal even for small n; skewed (e.g. exponential) need more.'],
    ['CLT', 'Is the sample mean a random variable?', 'Yes: it is a function of random variables and varies from sample to sample.'],
    ['CLT', 'In <code>replicate(n = 1000, expr = runif(n = 40, …))</code>, what are rows and columns?', 'Each <b>column</b> is one sample; rows = sample size (40); 1000 columns. <code>colMeans()</code> gives the 1000 sample means.'],
    ['CI', 'Point estimate vs interval estimate', 'A point estimate is a single value that varies from sample to sample; a CI gives a range of plausible values for the parameter.'],
    ['CI', 'Interpretation template', '"We are 100(1 − α)% confident that the population parameter lies between L and U."'],
    ['CI', 'z critical values for 90 / 95 / 98 / 99%', '1.645 / 1.960 / 2.326 / 2.576 — <code>qnorm(p = 1 - alpha/2)</code>'],
    ['CI', 'When do you use t instead of z for a mean?', 'σ unknown (only s), population approximately normal or n large. df = n − 1.'],
    ['CI', 't critical value in R', '<code>qt(p = 1 - alpha/2, df = n - 1)</code>'],
    ['CI', 'Three things that affect the margin of error', 'Confidence level (higher → wider), σ (larger → wider), n (larger → narrower).'],
    ['CI', 'Sample size for margin of error b', '\\(n = z_{\\alpha/2}^2\\sigma^2/b^2\\), always round <b>up</b>.'],
    ['CI', 't-distribution vs standard normal', 'Mean 0, symmetric, but thicker tails; approaches N(0,1) as df increases.'],
    ['CI', 'Why df = n − 1?', 'The deviations \\(x - \\bar x\\) sum to 0, so only n − 1 vary freely.'],
    ['CI', 'CI for a proportion', '\\(\\hat p \\pm z_{\\alpha/2}\\sqrt{\\hat p(1-\\hat p)/n}\\), need \\(n\\hat p \\ge 10\\), \\(n(1-\\hat p) \\ge 10\\).'],
    ['CI', 'What does "95% confidence" mean?', 'Over many repeated samples, about 95% of intervals built this way contain the true parameter.'],
    ['Tests', 'The five steps', '1. Formulate hypotheses 2. Check assumptions 3. Compute test statistic 4. Compute p-value 5. Reach conclusion (decision + context).'],
    ['Tests', 'Conclusion template', '"At the α% level of significance, from the sample data, there is (not) sufficient evidence to conclude that [Hₐ in context]."'],
    ['Tests', 'Decision rule', 'α > p-value → reject H₀. α ≤ p-value → do not reject H₀. Never "accept H₀".'],
    ['Tests', 'Define the p-value', 'The probability, if H₀ is true, of a result as extreme or more extreme than the one observed.'],
    ['Tests', 'p-value in R for Hₐ: μ > μ₀ (t)', '<code>1 - pt(t, df = n - 1)</code>'],
    ['Tests', 'p-value in R for Hₐ: μ ≠ μ₀ (z)', '<code>2 * (1 - pnorm(abs(z)))</code>'],
    ['Tests', 'One-proportion test statistic', '\\(z = \\dfrac{\\hat p - p_0}{\\sqrt{p_0(1-p_0)/n}}\\) (uses \\(p_0\\)); need \\(np_0, n(1-p_0) \\ge 10\\).'],
    ['Tests', 'Two-proportion pooled estimate', '\\(p_c = (x_A + x_B)/(n_A + n_B)\\)'],
    ['Tests', 'When is a test paired?', 'Two measurements on the same subject/object (before/after, dominant/weaker hand). Test the differences, df = pairs − 1.'],
    ['Tests', 'Welch two-sample t statistic', '\\(t = \\dfrac{\\bar x_1 - \\bar x_2}{\\sqrt{s_1^2/n_1 + s_2^2/n_2}}\\), df from Welch–Satterthwaite (not a whole number).'],
    ['Tests', 'prop.test reports X-squared. How does it relate to z?', 'X-squared = z²; the p-value is the same. Always use <code>correct = FALSE</code>.'],
    ['Tests', 'CI ↔ test', 'Two-sided test at α: reject H₀ iff the 100(1−α)% CI does <b>not</b> contain the null value.'],
    ['Tests', 'HW 12 Q2: "averages at least 50,000 miles". Hₐ?', 'Hₐ: μ < 50000 (data inconsistent with the claim). p = 0.0103 → reject. The posted key used the wrong tail.'],
    ['Regression', 'Least squares idea', 'Choose the line with the smallest sum of squared vertical distances (residuals), \\(SSE = \\sum e_i^2\\).'],
    ['Regression', 'Formulas for \\(\\hat\\beta_1, \\hat\\beta_0\\)', '\\(\\hat\\beta_1 = S_{xy}/S_{xx}\\), \\(\\hat\\beta_0 = \\bar y - \\hat\\beta_1\\bar x\\)'],
    ['Regression', 'Slope interpretation template', '"The slope represents the estimated change in the expected y for a 1-unit increase in x."'],
    ['Regression', 'Residual', '\\(e_i = y_i - \\hat y_i\\) (observed − predicted)'],
    ['Regression', 'Interpolation vs extrapolation', 'Inside the x-range: safe. Outside: risky, the line may no longer be valid.'],
    ['Regression', 'R² interpretation', '"Approximately __% of the variation in y can be explained by the variation in x, using the best-fit regression line." R² = r².'],
    ['Regression', 'Slope test', 'H₀: β₁ = 0 vs Hₐ: β₁ ≠ 0; t = Estimate / Std. Error, df = n − 2. Same t and p as the correlation test.'],
    ['Regression', 'Residual standard error', '\\(s = \\sqrt{SSE/(n-2)}\\) = <code>summary(mod)$sigma</code>; df printed = n − 2.'],
    ['Regression', 'Outlier rule', '|residual| > 2s → outlier. <code>abs(resid(mod)) > 2 * sum_mod$sigma</code>'],
    ['Regression', 'Influential point', 'Removing it changes the slope noticeably.'],
    ['Regression', 'Four regression assumptions', 'Linearity, normality of ε, constant variance, independence. Check with residuals vs fitted + normal Q-Q plot.'],
    ['Regression', 'Fan-shaped residual plot means…', 'Non-constant variance.'],
    ['Regression', 'Curved residual plot means…', 'The relationship is not linear.'],
    ['Regression', 'Correlation test statistic', '\\(t = r\\sqrt{n-2}/\\sqrt{1-r^2}\\), df = n − 2'],
    ['Regression', 'What does r measure?', 'Strength and direction of a <b>linear</b> relationship; −1 ≤ r ≤ 1. r ≈ 0 can still hide a curved relationship.'],
    ['Regression', 'shapiro.test p-value = 0.03 means…', 'Evidence the data are not normal (small p rejects normality).'],
  ];

  const decks = ['All', ...new Set(CARDS.map((c) => c[0]))];
  let deck = 'All', order = [], i = 0, known = new Set();
  const root = h('div');
  const sel = h('select', { style: 'max-width:200px' }, ...decks.map((d) => h('option', { value: d }, d)));
  const flash = h('div', { class: 'flash' });
  const inner = h('div', { class: 'flash-inner' });
  const front = h('div', { class: 'flash-face front' });
  const back = h('div', { class: 'flash-face back' });
  inner.append(front, back); flash.append(inner);
  const meta = h('div', { class: 'flash-meta' });
  inner.addEventListener('click', () => flash.classList.toggle('flipped'));

  function build() {
    order = CARDS.map((c, k) => k).filter((k) => deck === 'All' || CARDS[k][0] === deck);
    for (let a = order.length - 1; a > 0; a--) { const b = Math.floor(Math.random() * (a + 1)); [order[a], order[b]] = [order[b], order[a]]; }
    i = 0; known = new Set(); show();
  }
  function show() {
    flash.classList.remove('flipped');
    const remaining = order.filter((k) => !known.has(k));
    if (!remaining.length) {
      front.innerHTML = '🎉 You know every card in this deck!'; back.innerHTML = '';
      meta.textContent = ''; return;
    }
    const k = remaining[i % remaining.length];
    const c = CARDS[k];
    setTimeout(() => { front.innerHTML = `<div><div class="pill" style="margin-bottom:12px">${c[0]}</div><div>${c[1]}</div></div>`; back.innerHTML = `<div>${c[2]}</div>`; UI.math(flash); }, 150);
    meta.textContent = `${known.size} known · ${remaining.length} left · tap the card to flip`;
    flash.dataset.k = k;
  }
  sel.addEventListener('change', () => { deck = sel.value; build(); });
  root.append(h('h1', {}, 'Flashcards'),
    h('div', { class: 'btn-row', style: 'margin-bottom:16px' }, h('span', { class: 'muted' }, 'Deck:'), sel),
    flash, meta,
    h('div', { class: 'btn-row', style: 'justify-content:center' },
      h('button', { class: 'btn ghost', onclick: () => { i++; show(); } }, '↻ Still learning'),
      h('button', { class: 'btn primary', onclick: () => { known.add(Number(flash.dataset.k)); show(); } }, '✓ Got it'),
      h('button', { class: 'btn ghost', onclick: build }, 'Shuffle / restart')));
  document.addEventListener('keydown', function onKey(e) {
    if (!document.body.contains(root)) return document.removeEventListener('keydown', onKey);
    if (e.key === ' ') { e.preventDefault(); flash.classList.toggle('flipped'); }
  });
  build();
  return root;
};
