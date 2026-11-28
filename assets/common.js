// Shared by every page: nav, data loading, labels.
// To add a subject: add one line here (+ its colour var in site.css). See docs/ADDING-A-SUBJECT.md.
const SUBJECT_COLOR = {Economics: 'var(--econ)', Business: 'var(--bus)', Accounting: 'var(--acc)'};
const SUBJECTS = Object.keys(SUBJECT_COLOR);
const SERIES_FULL = {Jan: 'January', June: 'June', Oct: 'October'};
const QTYPE_LABELS = {
  mcq: 'Multiple choice', define: 'Define / identify', calculate: 'Calculation', diagram: 'Diagram',
  prepare: 'Prepare accounts / statements', explain: 'Explain / analyse (4–6)',
  discuss: 'Discuss / examine (8–10)', evaluate: 'Assess / evaluate (12+)',
};
const PAGES = [['index.html', 'Papers'], ['topics.html', 'Topics'], ['bundle.html', 'Bundles'], ['drill.html', 'Drill'], ['notes.html', 'Notes'], ['download.html', 'Download']];

function mountNav() {
  const here = location.pathname.split('/').pop() || 'index.html';
  const nav = document.getElementById('nav');
  nav.className = 'nav';
  nav.setAttribute('aria-label', 'Site');
  nav.innerHTML = PAGES.map(([h, l]) => `<a href="${h}"${h === here ? ' aria-current="page"' : ''}>${l}</a>`).join('');
}

async function getJSON(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${url}: HTTP ${r.status}`);
  return r.json();
}

const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const paperLabel = q => `${SERIES_FULL[q.s]} ${q.y} · Unit ${q.u}${q.v}`;
const qLabel = q => `Q${q.q}${q.part ? `(${q.part})` : ''}`;
mountNav();
