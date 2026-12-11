window.Pages = window.Pages || {};
Pages.home = function () {
  const h = UI.h;
  const root = h('div');
  const exam = new Date('2026-12-12T08:00:00');
  const days = Math.ceil((exam - new Date()) / 86400000);
  const solvedAll = TOPICS.reduce((s, t) => s + [0, 1, 2].filter((i) => UI.progress(t.id)[i]).length, 0);

  root.append(h('div', { class: 'hero' },
    h('h1', {}, 'MATH 186 · Final Exam Review'),
    h('p', {}, 'Every topic from the final exam study guide: the Central Limit Theorem, confidence intervals, hypothesis testing, and regression & correlation. In each section you learn the idea with a worked example from class and solve Problem 1, then prove you have it with Problems 2 and 3 (fresh numbers whenever you want more practice).'),
    (exam - new Date()) > 0 ? h('div', { class: 'countdown' }, `⏳ The final is ${days <= 1 ? 'tomorrow' : `in ${days} days`}: Sat 12/12 at 8:00 am, Pardee 28. Paper only, ~75 min (3-hour slot), reference sheet provided.`) : null,
    h('div', { class: 'keybox', style: 'margin-top:12px', html: '<b>From the professor:</b> when asked to conduct a hypothesis test, write <b>all five steps</b> (hypotheses, assumptions, test statistic, p-value, conclusion in context). A conclusion alone lost points on HW 11. Expect to <b>read R code and write basic R code by hand</b>.' }),
    h('div', { class: 'muted small', style: 'margin-top:6px' }, `Progress: ${solvedAll} / ${TOPICS.length * 3} problems solved`)));

  const groups = {};
  TOPICS.forEach((t) => (groups[t.group] = groups[t.group] || []).push(t));
  for (const [g, ts] of Object.entries(groups)) {
    root.append(h('div', { class: 'group-title' }, g));
    const grid = h('div', { class: 'grid' });
    ts.forEach((t) => {
      const pr = UI.progress(t.id);
      grid.append(h('a', { class: 'tcard', href: '#/topic/' + t.id },
        h('div', { class: 'num' }, `Section ${t.num}`),
        h('h3', {}, t.title),
        h('div', { class: 'hw' }, t.hw),
        h('div', { class: 'dots' }, [0, 1, 2].map((i) => h('span', { class: 'dot' + (pr[i] ? ' on' : '') })))));
    });
    root.append(grid);
  }

  root.append(h('div', { class: 'group-title' }, 'More ways to study'));
  const tools = [
    ['📝', 'Practice Exam', 'A timed 75-minute mock final covering all four units, graded with full solutions.', '#/exam'],
    ['🎯', 'Which Test?', 'Fast drill: read a study, pick the right interval or test, and write the hypotheses.', '#/drill'],
    ['⌨️', 'R Practice', 'Write the R code yourself (like on the paper exam), then run it as real R and get it checked.', '#/rpractice'],
    ['💻', 'R Console', 'Real R in your browser: qnorm, qt, t.test, prop.test, lm, cor.test.', '#/r'],
    ['🃏', 'Flashcards', 'Definitions, formulas, and "when do I use this?" cards.', '#/flashcards'],
    ['📄', 'Formula Sheet', 'The official final reference sheet plus what you must memorize, searchable.', '#/formulas'],
  ];
  const tg = h('div', { class: 'grid' });
  tools.forEach(([ico, title, desc, href]) => tg.append(h('a', { class: 'tcard tool', href },
    h('div', { class: 'ico' }, ico), h('div', {}, h('h3', {}, title), h('p', {}, desc)))));
  root.append(tg);
  return root;
};
