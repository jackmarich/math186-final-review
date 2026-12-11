window.Pages = window.Pages || {};
// "Which test?" drill — identify the interval/test, compute its key number, then the answer.
Pages.drill = function () {
  const h = UI.h;
  const DISTS = ['z-interval for μ', 't-interval for μ', 'CI for a proportion', 'One-sample z-test for μ', 'One-sample t-test for μ', 'One-proportion z-test',
    'Two-sample (Welch) t-test', 'Paired t-test', 'Two-proportion z-test', 'Correlation (slope) t-test'];
  const PARAMS = {
    'z-interval for μ': ['critical value z'], 't-interval for μ': ['critical value t'], 'CI for a proportion': ['critical value z'],
    'One-sample z-test for μ': ['test statistic z'], 'One-sample t-test for μ': ['test statistic t'], 'One-proportion z-test': ['test statistic z'],
    'Two-sample (Welch) t-test': ['test statistic t'], 'Paired t-test': ['test statistic t'], 'Two-proportion z-test': ['test statistic z'], 'Correlation (slope) t-test': ['test statistic t'],
  };
  const lv = (r) => r.pick([[90, 0.1], [95, 0.05], [99, 0.01]]);
  const GENS = [
    (r) => { const [L, a] = lv(r), n = r.pick([36, 50, 64, 100]), s = r.pick([4, 6, 7, 12]), x = r.int(20, 80), c = S.qnorm(1 - a / 2), m = c * s / Math.sqrt(n);
      return { text: `A random sample of ${n} commuters averages ${x} minutes. The population SD is known to be σ = ${s}. Build a ${L}% CI for the mean commute.`, dist: 'z-interval for μ', params: [c],
        q: { label: 'Upper bound', answer: x + m, r: `${x} + qnorm(p = 1 - ${a}/2) * ${s} / sqrt(${n})` }, why: 'A mean with σ known → z.' }; },
    (r) => { const [L, a] = lv(r), n = r.int(10, 30), s = r.pick([2.5, 3, 4.2]), x = r.int(10, 40), c = S.qt(1 - a / 2, n - 1), m = c * s / Math.sqrt(n);
      return { text: `${n} children used training wheels for an average of ${x} months with sample SD s = ${s}. Population approximately normal. Build a ${L}% CI for μ.`, dist: 't-interval for μ', params: [c],
        q: { label: 'Lower bound', answer: x - m, r: `${x} - qt(p = 1 - ${a}/2, df = ${n - 1}) * ${s} / sqrt(${n})` }, why: `A mean with σ unknown (only s) → t with df = ${n - 1}.` }; },
    (r) => { const [L, a] = lv(r), n = r.pick([200, 400, 500, 1200]), x = Math.round(n * (0.2 + r() * 0.6)), ph = x / n, c = S.qnorm(1 - a / 2), m = c * Math.sqrt(ph * (1 - ph) / n);
      return { text: `${x} of ${n} surveyed drivers say they always buckle up. Estimate the population proportion with ${L}% confidence.`, dist: 'CI for a proportion', params: [c],
        q: { label: 'Margin of error', answer: m, r: `phat <- ${x}/${n}\nqnorm(p = 1 - ${a}/2) * sqrt(phat * (1 - phat) / ${n})` }, why: 'One categorical variable, estimating p → z-interval with p̂.' }; },
    (r) => { const mu = r.pick([16.43, 50, 1200]), sig = mu === 16.43 ? 0.8 : mu === 50 ? 8 : 500, n = r.pick([15, 28, 40]), x = Number((mu - sig / Math.sqrt(n) * r.pick([1.2, 2.1, 2.5])).toFixed(2)), z = (x - mu) / (sig / Math.sqrt(n));
      return { text: `A claim says the mean is ${mu}. σ = ${sig} is known and the population is normal. A sample of ${n} has x̄ = ${x}. Is the mean less than ${mu}?`, dist: 'One-sample z-test for μ', params: [z],
        q: { label: 'p-value', answer: S.pnorm(z), r: `pnorm(q = (${x} - ${mu}) / (${sig} / sqrt(${n})))` }, why: 'One mean, σ known → z-test; Hₐ: μ < μ₀ is the left tail.' }; },
    (r) => { const dat = r.pick([[65, 65, 70, 67, 66, 63, 63, 68, 72, 71], [8.6, 9.4, 7.9, 6.8, 8.3, 7.3, 9.2, 9.6, 8.7, 11.4]]), mu = dat[0] === 65 ? 65 : 8, n = dat.length, t = (S.avg(dat) - mu) / (S.sd(dat) / Math.sqrt(n));
      return { text: `Data: ${dat.join(', ')}. Is the population mean greater than ${mu}? σ is unknown.`, dist: 'One-sample t-test for μ', params: [t],
        q: { label: 'p-value', answer: 1 - S.pt(t, n - 1), r: `dat <- c(${dat.join(', ')})\nt.test(x = dat, mu = ${mu}, alternative = "greater")` }, why: 'One numerical variable, σ unknown → one-sample t, df = n − 1.' }; },
    (r) => { const n = r.pick([100, 200, 400]), p0 = r.pick([0.5, 0.4, 0.3]), x = Math.round(n * (p0 + r.pick([-0.06, 0.03, 0.07]))), z = (x / n - p0) / Math.sqrt(p0 * (1 - p0) / n);
      return { text: `${x} of ${n} randomly chosen brides were younger than their grooms. Does the proportion differ from ${p0}?`, dist: 'One-proportion z-test', params: [z],
        q: { label: 'p-value', answer: 2 * (1 - S.pnorm(Math.abs(z))), r: `prop.test(x = ${x}, n = ${n}, p = ${p0}, correct = FALSE)` }, why: 'One categorical (yes/no) variable vs a claimed p₀ → one-proportion z (SE uses p₀).' }; },
    (r) => { const n1 = r.int(9, 30), n2 = r.int(9, 30), m1 = r.pick([2, 3, 74.6]), m2 = m1 + (m1 > 50 ? 37 : 1.2), s1 = m1 > 50 ? 49 : 0.87, s2 = m1 > 50 ? 67 : 1, t = (m1 - m2) / Math.sqrt(s1 * s1 / n1 + s2 * s2 / n2);
      return { text: `Group 1 (n = ${n1}): x̄ = ${m1}, s = ${s1}. Group 2 (n = ${n2}): x̄ = ${m2}, s = ${s2}. Two separate, independent groups. Do the means differ?`, dist: 'Two-sample (Welch) t-test', params: [t],
        q: null, why: 'Numerical + categorical with two independent groups → Welch two-sample t (df from Welch–Satterthwaite).' }; },
    (r) => { const b = [6.6, 6.5, 9.0, 10.3, 11.3, 8.1, 6.3, 11.6], a = [6.8, 2.4, 7.4, 8.5, 8.1, 6.1, 3.4, 2.0], d = b.map((v, i) => v - a[i]), t = S.avg(d) / (S.sd(d) / Math.sqrt(8));
      return { text: `Pain scores for the same 8 people before (${b.join(', ')}) and after hypnotism (${a.join(', ')}). Are scores lower after?`, dist: 'Paired t-test', params: [t],
        q: { label: 'p-value (d = before − after, Hₐ: μ_d > 0)', answer: 1 - S.pt(t, 7), r: `t.test(x = before, y = after, mu = 0, alternative = "greater", paired = TRUE)` }, why: 'The same subjects measured twice → paired t on the differences, df = pairs − 1.' }; },
    (r) => { const nA = r.int(900, 2300), nB = r.int(900, 2300), xA = Math.round(nA * 0.39), xB = Math.round(nB * r.pick([0.31, 0.36, 0.38])), pc = (xA + xB) / (nA + nB), z = (xA / nA - xB / nB) / Math.sqrt(pc * (1 - pc) * (1 / nA + 1 / nB));
      return { text: `${xA} of ${nA} people in their twenties and ${xB} of ${nB} people in their thirties use a fitness tracker. Is the proportion higher for twenties?`, dist: 'Two-proportion z-test', params: [z],
        q: { label: 'p-value', answer: 1 - S.pnorm(z), r: `prop.test(x = c(${xA}, ${xB}), n = c(${nA}, ${nB}), alternative = "greater", correct = FALSE)` }, why: 'Two categorical variables (age group × uses tracker) → two-proportion z with pooled p_c.' }; },
    (r) => { const n = r.int(8, 30), rr = Number((r.pick([-1, 1]) * (0.3 + r() * 0.6)).toFixed(3)), t = rr * Math.sqrt(n - 2) / Math.sqrt(1 - rr * rr);
      return { text: `For ${n} countries, the correlation between coffee consumption and heart-disease deaths is r = ${rr}. Is there a significant linear relationship?`, dist: 'Correlation (slope) t-test', params: [t],
        q: { label: 'p-value', answer: 2 * (1 - S.pt(Math.abs(t), n - 2)), r: `t <- ${rr} * sqrt(${n} - 2) / sqrt(1 - ${rr}^2)\n2 * (1 - pt(abs(t), df = ${n} - 2))` }, why: 'Two numerical variables, H₀: ρ = 0 → t = r√(n−2)/√(1−r²) with df = n − 2 (same as the slope test).' }; },
  ];

  const root = h('div');
  let streak = 0, right = 0, total = 0;
  const stats = h('div', { class: 'muted small' });
  root.append(h('h1', {}, 'Which Test?'),
    h('p', { class: 'muted' }, 'Half the battle on the final is picking the right procedure. Read the study, choose the interval or test, compute its key number (critical value or test statistic), then finish the problem.'),
    stats);
  const area = h('div');
  root.append(area);

  function next() {
    area.innerHTML = '';
    const rng = S.rng(Math.floor(Math.random() * 1e9));
    const sc = rng.pick(GENS)(rng);
    const card = h('section', { class: 'card' });
    card.append(h('div', { class: 'prompt', html: `<p>${sc.text}</p>` }));
    const sel = h('select', {}, h('option', { value: '' }, '— choose a procedure —'), ...DISTS.map((d) => h('option', { value: d }, d)));
    const paramBox = h('div', { class: 'parts' });
    const qBox = h('div');
    let pin = [], qin = null;
    sel.addEventListener('change', () => {
      paramBox.innerHTML = ''; pin = [];
      (PARAMS[sel.value] || []).forEach((name) => {
        const i = h('input', { class: 'ans', placeholder: name });
        pin.push(i);
        paramBox.append(h('label', {}, h('div', { class: 'part-label' }, name), i));
      });
    });
    if (sc.q) {
      qin = h('input', { class: 'ans', placeholder: 'number or R expression' });
      qBox.append(h('div', { class: 'part', style: 'padding-left:0' }, h('div', { class: 'part-label' }, `Then compute: ${sc.q.label}`), qin));
    }
    const fb = h('div', { class: 'solution hidden' });
    const check = h('button', { class: 'btn primary', onclick: () => {
      const distOk = sel.value === sc.dist;
      let paramsOk = distOk;
      if (distOk) sc.params.forEach((v, i) => { if (UI.check({ answer: v, tol: 0.005, rel: 0.003 }, pin[i].value) !== true) paramsOk = false; });
      let qOk = true;
      if (sc.q) qOk = UI.check({ answer: sc.q.answer }, qin.value) === true;
      const all = distOk && paramsOk && qOk;
      total++; if (all) { right++; streak++; } else streak = 0;
      stats.textContent = `Score: ${right}/${total} · Streak: ${streak}${streak >= 5 ? ' 🔥' : ''}`;
      fb.innerHTML = `<p><b>${distOk ? '✓' : '✗'} Procedure:</b> ${sc.dist} · ${PARAMS[sc.dist][0]} = ${S.r(sc.params[0], 4)}${distOk && !paramsOk ? ' (check your number)' : ''}</p><p class="muted">${sc.why}</p>` +
        (sc.q ? `<p><b>${qOk ? '✓' : '✗'} ${sc.q.label}</b> = ${S.r(sc.q.answer, 5)}</p>` : '');
      if (sc.q) fb.append(UI.rBlock(sc.q.r));
      fb.classList.remove('hidden');
      check.disabled = true;
      UI.math(fb);
    } }, 'Check');
    card.append(h('div', { class: 'part', style: 'padding-left:0' }, h('div', { class: 'part-label' }, 'Procedure'), sel), paramBox, qBox,
      h('div', { class: 'actions' }, check, h('button', { class: 'btn ghost', onclick: next }, 'Next scenario →')), fb);
    area.append(card);
    UI.math(card);
  }
  next();
  return root;
};
