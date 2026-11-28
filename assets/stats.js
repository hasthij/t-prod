// Topic statistics from questions.json, shared by topics.html and notes.html.
const paperId = q => `${q.y}|${q.s}|${q.u}|${q.v}`;

function topicStats(QS, sub, topic) {
  const all = QS.filter(q => q.sub === sub);
  const mine = all.filter(q => q.topics.includes(topic));
  const years = [...new Set(all.map(q => q.y))].sort();
  const sum = rows => rows.reduce((a, q) => a + q.marks, 0);
  const papers = new Set(all.map(paperId)), hit = new Set(mine.map(paperId));
  const perYear = years.map(y => {
    const a = all.filter(q => q.y === y), m = mine.filter(q => q.y === y);
    return {y, marks: sum(m), n: m.length, pct: sum(a) ? sum(m) / sum(a) * 100 : 0};
  });
  const byType = {};
  for (const q of mine) byType[q.type] = (byType[q.type] || 0) + q.marks;
  const byUnit = {};
  for (const q of mine) byUnit['Unit ' + q.u] = (byUnit['Unit ' + q.u] || 0) + q.marks;
  const bySeries = {};
  for (const q of mine) bySeries[q.s] = (bySeries[q.s] || 0) + 1;
  const big = mine.reduce((b, q) => (!b || q.marks > b.marks ? q : b), null);
  return {
    n: mine.length, marks: sum(mine), share: sum(all) ? sum(mine) / sum(all) * 100 : 0,
    papers: papers.size, hitPapers: hit.size, avg: mine.length ? sum(mine) / mine.length : 0,
    perYear, byType, byUnit, bySeries, big, rows: mine,
  };
}

// Column chart: share of the subject's marks per year; label = marks.
function trendSvg(st, color) {
  const W = 360, H = 170, L = 30, B = 24, T = 14, n = st.perYear.length;
  const max = Math.max(5, Math.ceil(Math.max(...st.perYear.map(p => p.pct)) / 5) * 5);
  const bw = (W - L - 8) / n, ph = H - B - T;
  const avg = st.share, ay = T + ph - avg / max * ph;
  const bars = st.perYear.map((p, i) => {
    const h = p.pct / max * ph, x = L + i * bw + bw * .18;
    return `<rect x="${x.toFixed(1)}" y="${(T + ph - h).toFixed(1)}" width="${(bw * .64).toFixed(1)}" height="${h.toFixed(1)}" rx="2" fill="${color}"/>
      <text x="${(x + bw * .32).toFixed(1)}" y="${(T + ph - h - 3).toFixed(1)}" text-anchor="middle" font-size="9" fill="currentColor">${p.marks || ''}</text>
      <text x="${(x + bw * .32).toFixed(1)}" y="${H - 8}" text-anchor="middle" font-size="9.5" fill="currentColor">${String(p.y).slice(2)}</text>`;
  }).join('');
  const ticks = [0, max / 2, max].map(v => { const y = T + ph - v / max * ph;
    return `<line x1="${L}" x2="${W - 4}" y1="${y}" y2="${y}" stroke="currentColor" opacity=".15"/><text x="${L - 4}" y="${y + 3}" text-anchor="end" font-size="9" fill="currentColor">${v}%</text>`; }).join('');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Share of ${esc(st.perYear.map(p => p.y + ': ' + p.pct.toFixed(0) + '%').join(', '))}" style="width:100%;height:auto;color:var(--ink)">
    ${ticks}${bars}<line x1="${L}" x2="${W - 4}" y1="${ay}" y2="${ay}" stroke="currentColor" stroke-dasharray="4 3"/></svg>`;
}

function barList(obj, color, fmt) {
  const e = Object.entries(obj).sort((a, b) => b[1] - a[1]), m = Math.max(1, ...e.map(x => x[1]));
  return e.map(([k, v]) => `<div class="hb"><span>${esc(fmt ? fmt(k) : k)}</span><i><b style="width:${v / m * 100}%;background:${color}"></b></i><em>${v}</em></div>`).join('');
}

function statsHtml(st, color) {
  if (!st.n) return '<p class="muted">No past questions matched this topic yet.</p>';
  const hot = st.perYear.filter(p => p.marks).length;
  const verdict = st.hitPapers / st.papers >= .5 ? 'a near-certain topic: revise it first'
    : st.hitPapers / st.papers >= .25 ? 'a regular topic: expect it most years' : 'an occasional topic: lower priority, but do not skip it';
  return `<div class="stat-grid">
    <div><b>${st.share.toFixed(1)}%</b><span>of the subject's marks</span></div>
    <div><b>${st.hitPapers}/${st.papers}</b><span>papers contain it</span></div>
    <div><b>${st.avg.toFixed(1)}</b><span>average marks per question</span></div>
    <div><b>${st.big.marks}</b><span>biggest question (${esc(paperLabel(st.big))} ${esc(qLabel(st.big))})</span></div></div>
    <p class="muted" style="margin:8px 0">It appeared in ${hot} of ${st.perYear.length} years: ${verdict}.</p>
    <div class="stat-cols"><div><h4>Share of marks per year (labels = marks, dashed = average ${st.share.toFixed(1)}%)</h4>${trendSvg(st, color)}</div>
    <div><h4>Marks by question type</h4>${barList(st.byType, color, k => QTYPE_LABELS[k])}<h4>Marks by unit</h4>${barList(st.byUnit, color)}<h4>Questions by series</h4>${barList(st.bySeries, color, k => SERIES_FULL[k])}</div></div>`;
}

const STATS_CSS = `.stat-cols svg{stroke:none}
.stat-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px}
.stat-grid>div{background:var(--bg);border-radius:var(--r);padding:10px 12px}.stat-grid b{display:block;font:500 1.375rem var(--mono)}.stat-grid span{font-size:.8125rem;color:var(--muted)}
.stat-cols{display:grid;grid-template-columns:1fr 1fr;gap:16px}.stat-cols h4{margin:10px 0 4px;font-size:.75rem;text-transform:uppercase;letter-spacing:.06em;color:var(--muted)}
.hb{display:grid;grid-template-columns:120px 1fr 28px;gap:8px;align-items:center;font-size:.8125rem;margin:3px 0}.hb i{background:var(--bg);height:10px;border-radius:5px;overflow:hidden}.hb b{display:block;height:100%}.hb em{font:normal .8125rem var(--mono);text-align:right}
@media(max-width:700px){.stat-cols{grid-template-columns:1fr}}`;
