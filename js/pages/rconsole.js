window.Pages = window.Pages || {};
// In-browser R via webR (loaded lazily the first time this page opens).
(function () {
  const WEBR_URL = 'https://webr.r-wasm.org/v0.4.2/webr.mjs';
  let webRPromise = null;
  function getWebR(status) {
    if (!webRPromise) {
      webRPromise = (async () => {
        status('Downloading R (about 20 MB the first time; it is cached after that)…');
        const { WebR } = await import(WEBR_URL);
        const webR = new WebR();
        await webR.init();
        return webR;
      })();
      webRPromise.catch(() => { webRPromise = null; });
    }
    return webRPromise;
  }
  window.RRun = { getWebR };

  const SNIPS = [
    ['CLT: x̄', 'pnorm(q = 8.5, mean = 8.2, sd = 1 / sqrt(60)) -\n  pnorm(q = 8, mean = 8.2, sd = 1 / sqrt(60))\nqnorm(p = 0.9, mean = 8.2, sd = 1 / sqrt(60))'],
    ['CLT: p̂', '1 - pnorm(q = 0.5, mean = 0.49, sd = sqrt(0.49 * (1 - 0.49) / 500))'],
    ['Simulate CLT', 'set.seed(186)\nsample_size <- 40\nall_samples <- replicate(n = 1000, expr = runif(n = sample_size, min = 2, max = 3))\nall_sample_means <- colMeans(all_samples)\nhist(all_sample_means)\nmean(all_sample_means)\nsd(all_sample_means)\n1 / sqrt(12) / sqrt(sample_size)'],
    ['z-interval', 'xbar <- 23.6\ncrit_val <- qnorm(p = 1 - 0.1/2)\nmoe <- crit_val * 7 / sqrt(100)\nc(xbar - moe, xbar + moe)'],
    ['t-interval', 'dat <- c(8.6, 9.4, 7.9, 6.8, 8.3, 7.3, 9.2, 9.6, 8.7, 11.4, 10.3, 5.4, 8.1, 5.5, 6.9)\nxbar <- mean(dat)\ncrit_val <- qt(p = 1 - 0.05/2, df = 14)\nmoe <- crit_val * sd(dat) / sqrt(15)\nc(xbar - moe, xbar + moe)'],
    ['p CI', 'phat <- 421 / 500\ncrit_val <- qnorm(p = 1 - 0.05/2)\nmoe <- crit_val * sqrt(phat * (1 - phat) / 500)\nc(phat - moe, phat + moe)'],
    ['t.test', 'dat <- c(65, 65, 70, 67, 66, 63, 63, 68, 72, 71)\nt.test(x = dat, mu = 65, alternative = "greater", conf.level = 0.95)'],
    ['prop.test', 'prop.test(x = 53, n = 100, p = 0.5, alternative = "two.sided", conf.level = 0.99, correct = FALSE)\nprop.test(x = c(379, 404), n = c(973, 1304), alternative = "greater", correct = FALSE)'],
    ['Paired', 'before <- c(6.6, 6.5, 9.0, 10.3, 11.3, 8.1, 6.3, 11.6)\nafter <- c(6.8, 2.4, 7.4, 8.5, 8.1, 6.1, 3.4, 2.0)\nt.test(x = before, y = after, mu = 0, alternative = "greater", paired = TRUE)'],
    ['lm', 'x <- 5:10 * 10\ny <- c(80, 55, 45, 35, 25, 22)\nmod <- lm(y ~ x)\nsummary(mod)\npredict(mod, newdata = data.frame(x = 95))\nabs(resid(mod)) > 2 * summary(mod)$sigma'],
    ['cor.test', 'cor.test(x = mtcars$qsec, y = mtcars$mpg, alternative = "two.sided", conf.level = 0.99)'],
  ];

  Pages.rconsole = function () {
    const h = UI.h;
    const root = h('div', { class: 'rconsole' });
    let pre = '';
    try { pre = sessionStorage.getItem('m186f:rcode') || ''; sessionStorage.removeItem('m186f:rcode'); } catch (e) {}
    const ta = h('textarea', { spellcheck: 'false', rows: 9 });
    ta.value = pre || '# Type R code here, then press Run (or Ctrl/Cmd + Enter)\npbinom(q = 6, size = 20, prob = 0.25)';
    const out = h('pre', { class: 'rout' }, '');
    const status = h('div', { class: 'muted small' }, 'R loads when you press Run the first time.');
    const run = h('button', { class: 'btn primary', onclick: go }, '▶ Run');
    ta.addEventListener('keydown', (e) => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); go(); } });

    async function go() {
      run.disabled = true;
      out.textContent = '';
      try {
        const webR = await getWebR((m) => (status.textContent = m));
        status.textContent = 'Running…';
        const shelter = await new webR.Shelter();
        try {
          const res = await shelter.captureR(ta.value, { withAutoprint: true, captureStreams: true, captureConditions: false });
          out.innerHTML = '';
          for (const line of res.output) {
            const span = document.createElement('span');
            if (line.type === 'stderr') span.className = 'err';
            span.textContent = line.data + '\n';
            out.append(span);
          }
          if (!res.output.length) out.textContent = '(no output)';
        } catch (err) {
          out.innerHTML = '';
          const span = document.createElement('span');
          span.className = 'err';
          span.textContent = 'Error: ' + (err.message || err);
          out.append(span);
        } finally {
          shelter.purge();
        }
        status.textContent = 'R is ready.';
      } catch (err) {
        status.textContent = 'Could not load R in this browser: ' + (err.message || err) + '. Try Chrome, Edge, Safari, or Firefox (desktop works best).';
      }
      run.disabled = false;
    }

    root.append(h('h1', {}, 'R Console'),
      h('p', { class: 'muted' }, 'This is real R (via webR) running inside your browser. Practice typing the same commands you will use in Posit Cloud on the exam.'),
      h('div', { class: 'snips' }, ...SNIPS.map(([name, code]) => h('button', { class: 'btn ghost small', onclick: () => { ta.value = code; } }, name))),
      ta,
      h('div', { class: 'actions' }, run, h('button', { class: 'btn ghost', onclick: () => { ta.value = ''; ta.focus(); } }, 'Clear'), status),
      out,
      h('section', { class: 'card', style: 'margin-top:20px' },
        h('h3', {}, 'Cheat sheet'),
        h('div', { html: UI.table([['Need', 'R'], ['z critical value', '<code>qnorm(p = 1 - alpha/2)</code>'], ['t critical value', '<code>qt(p = 1 - alpha/2, df = n - 1)</code>'], ['p-value, Hₐ >', '<code>1 - pnorm(z)</code> / <code>1 - pt(t, df)</code>'], ['p-value, Hₐ <', '<code>pnorm(z)</code> / <code>pt(t, df)</code>'], ['p-value, Hₐ ≠', '<code>2 * (1 - pnorm(abs(z)))</code> / <code>2 * (1 - pt(abs(t), df))</code>'], ['regression', '<code>mod <- lm(y ~ x); summary(mod)</code>']]) })));
    if (pre) setTimeout(go, 50);
    return root;
  };
})();
