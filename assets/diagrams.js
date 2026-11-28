/* Reusable SVG diagrams for notes. DIAGRAMS[name] = {title, caption, svg}. Coordinates are 0..100 on both axes. */
(function () {
  const X0 = 44, X1 = 340, Y0 = 224, Y1 = 16;
  const px = x => X0 + (X1 - X0) * x / 100, py = y => Y0 - (Y0 - Y1) * y / 100;
  const C = {d: 'var(--bus,#1F6FEB)', s: 'var(--econ,#0F766E)', n: 'var(--acc,#B45309)', r: '#B3261E', g: 'var(--muted,#5B6663)'};

  const axes = (xl, yl) => `<line x1="${X0}" y1="${Y1}" x2="${X0}" y2="${Y0}" stroke="${C.g}" stroke-width="1.5"/><line x1="${X0}" y1="${Y0}" x2="${X1}" y2="${Y0}" stroke="${C.g}" stroke-width="1.5"/>
    <text x="${X1}" y="${Y0 + 22}" text-anchor="end" >${xl}</text><text x="${X0 - 6}" y="${Y1 - 4}" text-anchor="start" >${yl}</text>`;
  const line = (pts, col, label, opts = {}) => `<polyline fill="none" stroke="${col}" stroke-width="2.5"${opts.dash ? ' stroke-dasharray="6 4"' : ''} points="${pts.map(([x, y]) => px(x) + ',' + py(y)).join(' ')}"/>${label ? `<text x="${px(pts[pts.length - 1][0]) + 4}" y="${py(pts[pts.length - 1][1]) + 4}" fill="${col}" font-weight="600">${label}</text>` : ''}`;
  const curve = (f, col, label, a = 5, b = 95, dash) => { const p = []; for (let x = a; x <= b; x += 3) p.push([x, f(x)]); return line(p, col, label, {dash}); };
  const guide = (x, y, lx, ly) => `<path d="M${px(x)} ${Y0} V${py(y)} H${X0}" fill="none" stroke="${C.g}" stroke-dasharray="3 3"/><circle cx="${px(x)}" cy="${py(y)}" r="3.5" fill="${C.g}"/>
    ${lx ? `<text x="${px(x)}" y="${Y0 + 14}" text-anchor="middle" >${lx}</text>` : ''}${ly ? `<text x="${X0 - 6}" y="${py(y) + 4}" text-anchor="end" >${ly}</text>` : ''}`;
  const dot = (x, y, t, dx = 8, dy = -6) => `<circle cx="${px(x)}" cy="${py(y)}" r="3.5" fill="${C.r}"/><text x="${px(x) + dx}" y="${py(y) + dy}" font-weight="600" fill="${C.r}">${t}</text>`;
  const poly = (pts, fill, op = .25) => `<polygon points="${pts.map(([x, y]) => px(x) + ',' + py(y)).join(' ')}" fill="${fill}" fill-opacity="${op}"/>`;
  const label = (x, y, t, col = C.g, anchor = 'middle') => `<text x="${px(x)}" y="${py(y)}" text-anchor="${anchor}"  fill="${col}">${t}</text>`;
  const wrap = (body, w = 360, h = 250) => `<svg viewBox="0 0 ${w} ${h}" role="img" xmlns="http://www.w3.org/2000/svg" font-size="12" font-family="Fira Sans,sans-serif" fill="currentColor">${body}</svg>`;

  const dem = x => 92 - 0.8 * x, sup = x => 8 + 0.8 * x;
  const D = {};

  D.supplyDemand = {title: 'Supply and demand: a demand shift', caption: 'Demand shifts right (D1 to D2). Price and quantity both rise. Moving along a curve is caused by price; shifting is caused by anything else.',
    svg: wrap(axes('Quantity', 'Price') + curve(sup, C.s, 'S') + curve(dem, C.d, 'D1') + curve(x => dem(x - 14) , C.d, 'D2', 20, 95, true) + guide(52.5, 50, 'Q1') + dot(59, 56.5, 'E2', 8, -8) + guide(52.5, 50) + label(52.5, 42, 'E1', C.g))};

  D.elasticity = {title: 'Elastic vs inelastic demand', caption: 'Same price rise, very different quantity response. Steeper curve = inelastic (PED < 1), flatter = elastic (PED > 1).',
    svg: wrap(axes('Quantity', 'Price') + curve(x => 85 - 0.35 * x, C.d, 'Inelastic', 10, 85) + curve(x => 85 - 1.6 * x, C.s, 'Elastic', 5, 50) + label(68, 96, 'Steep = inelastic, flat = elastic'))};

  D.tax = {title: 'Indirect tax and its incidence', caption: 'A per-unit tax shifts supply up by the tax. Consumers pay P2 instead of P1, producers keep P3. The more inelastic side bears more. The shaded block is tax revenue; the red triangle is welfare loss.',
    svg: wrap(axes('Quantity', 'Price') + curve(sup, C.s, 'S1') + curve(x => sup(x) + 20, C.s, 'S+tax', 5, 75, true) + curve(dem, C.d, 'D') + poly([[0, 60], [40, 60], [40, 40], [0, 40]], C.n, .3) + poly([[40, 40], [40, 60], [52.5, 50]], C.r, .4) + guide(52.5, 50, 'Q1', 'P1') + `<path d="M${px(40)} ${Y0} V${py(60)}" stroke="${C.g}" stroke-dasharray="3 3"/>` + label(40, -6, 'Q2') + label(-4, 61, 'P2', C.r, 'end') + label(-4, 39, 'P3', C.r, 'end') + label(20, 50, 'Revenue', C.g))};

  D.externality = {title: 'Negative externality', caption: 'MSC lies above MPC by the external cost. The market produces Qm where MPC = MSB; the social optimum is Qs. The triangle between is the welfare loss.',
    svg: wrap(axes('Quantity', 'Cost / benefit') + curve(sup, C.s, 'MPC') + curve(x => sup(x) + 22, C.r, 'MSC', 5, 75) + curve(dem, C.d, 'MSB = MPB') + poly([[39, 54], [52.5, 50], [39, 60.8]], C.r, .35) + guide(52.5, 50, 'Qm') + `<path d="M${px(39)} ${Y0} V${py(60.8)}" stroke="${C.g}" stroke-dasharray="3 3"/>` + label(39, -6, 'Qs'))};

  D.ppf = {title: 'Production possibility frontier', caption: 'On the curve = efficient. Inside = unemployed resources. Outward shift = economic growth. Bowed shape shows increasing opportunity cost.',
    svg: wrap(axes('Good X', 'Good Y') + curve(x => Math.sqrt(Math.max(0, 8100 - x * x)) * 1.05 , C.d, '', 0, 90) + curve(x => Math.sqrt(Math.max(0, 10000 - x * x)) * 1.05, C.s, 'Growth', 0, 98, true) + dot(30, 70, 'A', 6, -6) + `<circle cx="${px(25)}" cy="${py(40)}" r="3.5" fill="${C.g}"/><text x="${px(25) + 8}" y="${py(40) + 4}" >B (inefficient)</text>` + label(70, 70, 'Efficient points on curve'))};

  D.adas = {title: 'AD/AS: demand-pull and cost-push', caption: 'AD1 to AD2 raises price level and output (demand-pull). SRAS shifting left raises prices but cuts output (cost-push). LRAS is potential output.',
    svg: wrap(axes('Real GDP', 'Price level') + `<line x1="${px(60)}" y1="${py(0)}" x2="${px(60)}" y2="${py(95)}" stroke="${C.g}" stroke-width="2.5"/><text x="${px(60) + 4}" y="${py(92)}" font-weight="600">LRAS</text>` + curve(x => 10 + 0.8 * x, C.s, 'SRAS', 5, 80) + curve(x => 100 - 0.9 * x, C.d, 'AD1', 5, 95) + curve(x => 125 - 0.9 * x, C.d, 'AD2', 30, 100, true) + dot(50, 50, 'E1', 8, 14))};

  D.multiplier = {title: 'The multiplier', caption: 'An injection raises income by more than itself. The bigger the marginal propensity to consume, the bigger the multiplier. Each round re-spends a fraction MPC.',
    svg: wrap(`<g>${[0, 1, 2, 3, 4, 5].map(i => { const v = 100 * Math.pow(0.6, i); return `<rect x="${44 + i * 48}" y="${224 - v * 1.9}" width="36" height="${v * 1.9}" fill="${C.d}" fill-opacity="${1 - i * .13}"/><text x="${62 + i * 48}" y="${218 - v * 1.9}" text-anchor="middle" >${Math.round(v)}</text><text x="${62 + i * 48}" y="240" text-anchor="middle" >R${i}</text>`; }).join('')}</g><text x="44" y="16" font-weight="600">MPC = 0.6 → multiplier = 1 / (1 − 0.6) = 2.5</text>`)};

  D.lorenz = {title: 'Lorenz curve', caption: 'The further the curve bows below the line of equality, the greater the inequality. Gini = A / (A + B).',
    svg: wrap(axes('Cumulative % of households', 'Cumulative % of income') + line([[0, 0], [100, 100]], C.g, '', {dash: true}) + curve(x => Math.pow(x / 100, 2.2) * 100, C.d, 'Lorenz', 0, 100) + label(30, 62, 'A', C.g) + label(65, 28, 'B', C.g) + label(78, 90, 'Equality', C.g))};

  D.costs = {title: 'Short-run cost curves', caption: 'MC cuts AC at the minimum of AC. Profit-maximising output is where MC = MR. Rising MC reflects diminishing marginal returns.',
    svg: wrap(axes('Output', 'Cost / revenue') + curve(x => 100 * (Math.pow((x - 45) / 45, 2) * 0.5 + 0.28) / 1.1, C.n, 'AC', 8, 95) + curve(x => Math.max(4, 8 + Math.pow(x / 14, 2.6)), C.r, 'MC', 3, 82) + `<line x1="${X0}" y1="${py(46)}" x2="${X1}" y2="${py(46)}" stroke="${C.d}" stroke-width="2.5"/><text x="${px(86)}" y="${py(50)}" font-weight="600" fill="${C.d}">AR = MR</text>`)};

  D.monopoly = {title: 'Monopoly: supernormal profit', caption: 'Produce where MC = MR (Qm), then read the price off demand (AR). Supernormal profit = (AR − AC) × Qm. Price is above MC, so allocatively inefficient.',
    svg: wrap(axes('Quantity', 'Price / cost') + curve(x => 92 - 0.9 * x, C.d, 'AR', 3, 95) + curve(x => 92 - 1.8 * x, C.d, 'MR', 3, 50, true) + curve(x => 14 + 0.9 * x, C.r, 'MC', 3, 85) + curve(x => 100 * (Math.pow((x - 40) / 40, 2) * 0.12 + 0.34), C.n, 'AC', 12, 90) + poly([[0, 63], [29, 63], [29, 41], [0, 41]], C.n, .3) + `<path d="M${px(29)} ${Y0} V${py(63)}" stroke="${C.g}" stroke-dasharray="3 3"/>` + label(29, -6, 'Qm'))};

  D.breakEven = {title: 'Break-even chart', caption: 'Break-even is where total revenue meets total cost. Left of it = loss, right = profit. Margin of safety = actual output − break-even output.',
    svg: wrap(axes('Output', '£') + line([[0, 0], [90, 90]], C.d, 'TR') + line([[0, 30], [90, 66]], C.r, 'TC') + `<line x1="${X0}" y1="${py(30)}" x2="${px(90)}" y2="${py(30)}" stroke="${C.g}" stroke-dasharray="5 3"/>` + label(8, 34, 'Fixed costs', C.g, 'start') + guide(50, 50, 'BEP') + dot(50, 50, 'Break-even', 8, 16) + label(75, 36, 'Profit', C.s) + label(20, 24, 'Loss', C.r))};

  D.plc = {title: 'Product life cycle', caption: 'Sales rise through introduction and growth, level in maturity, then fall in decline. Extension strategies try to postpone decline. Profits lag sales.',
    svg: wrap(axes('Time', 'Sales') + line([[2, 6], [12, 10], [24, 34], [38, 66], [52, 80], [66, 78], [78, 56], [90, 30], [98, 14]], C.d, '') + ['Intro:10', 'Growth:32', 'Maturity:62', 'Decline:88'].map(s => { const [t, x] = s.split(':'); return label(+x, 96, t, C.g); }).join('') + ['21', '45', '76'].map(x => `<line x1="${px(x)}" y1="${py(0)}" x2="${px(x)}" y2="${py(92)}" stroke="${C.g}" stroke-dasharray="2 4"/>`).join(''))};

  D.boston = {title: 'Boston matrix', caption: 'Classifies products by market growth and relative market share. Stars need investment, cash cows fund it, question marks need a decision, dogs are candidates for divestment.',
    svg: wrap(`<rect x="60" y="20" width="120" height="90" fill="${C.d}" fill-opacity=".15" stroke="${C.g}"/><rect x="180" y="20" width="120" height="90" fill="${C.n}" fill-opacity=".15" stroke="${C.g}"/><rect x="60" y="110" width="120" height="90" fill="${C.s}" fill-opacity=".15" stroke="${C.g}"/><rect x="180" y="110" width="120" height="90" fill="${C.r}" fill-opacity=".12" stroke="${C.g}"/>
    <text x="120" y="68" text-anchor="middle" font-weight="600">Star</text><text x="240" y="68" text-anchor="middle" font-weight="600">Question mark</text><text x="120" y="158" text-anchor="middle" font-weight="600">Cash cow</text><text x="240" y="158" text-anchor="middle" font-weight="600">Dog</text>
    <text x="180" y="218" text-anchor="middle" >Relative market share (high ← → low)</text><text x="22" y="110"  transform="rotate(-90 22 110)" text-anchor="middle">Market growth (high ↑)</text>`, 360, 230)};

  D.ansoff = {title: 'Ansoff matrix', caption: 'Risk rises as you move from existing products and markets (penetration) to new products and new markets (diversification).',
    svg: wrap(`<rect x="70" y="30" width="120" height="80" fill="${C.s}" fill-opacity=".15" stroke="${C.g}"/><rect x="190" y="30" width="120" height="80" fill="${C.d}" fill-opacity=".15" stroke="${C.g}"/><rect x="70" y="110" width="120" height="80" fill="${C.d}" fill-opacity=".15" stroke="${C.g}"/><rect x="190" y="110" width="120" height="80" fill="${C.r}" fill-opacity=".12" stroke="${C.g}"/>
    <text x="130" y="74" text-anchor="middle" font-weight="600">Market penetration</text><text x="250" y="74" text-anchor="middle" font-weight="600">Product dev.</text><text x="130" y="154" text-anchor="middle" font-weight="600">Market dev.</text><text x="250" y="154" text-anchor="middle" font-weight="600">Diversification</text>
    <text x="130" y="22" text-anchor="middle" >Existing products</text><text x="250" y="22" text-anchor="middle" >New products</text><text x="62" y="74" text-anchor="end" >Existing</text><text x="62" y="154" text-anchor="end" >New</text><text x="62" y="46" text-anchor="end" >markets</text>`, 360, 210)};

  D.cashflow = {title: 'Profit vs cash flow', caption: 'A business can be profitable yet run out of cash if customers pay late or stock builds up. Closing balance rolls into next month\'s opening balance.',
    svg: wrap(`<g >${['Opening', 'Inflow', 'Outflow', 'Closing'].map((t, i) => { const h = [60, 80, 95, 45][i], c = [C.g, C.s, C.r, C.d][i]; return `<rect x="${50 + i * 75}" y="${200 - h * 1.5}" width="52" height="${h * 1.5}" fill="${c}" fill-opacity=".7"/><text x="${76 + i * 75}" y="218" text-anchor="middle" >${t}</text>`; }).join('')}</g><text x="44" y="22" font-weight="600">Closing = Opening + Inflow − Outflow</text>`, 360, 230)};

  D.accounts = {title: 'T-account (double entry)', caption: 'Every transaction has a debit and a credit of equal value. Debits go left, credits right; the balance carried down is the difference.',
    svg: wrap(`<line x1="40" y1="40" x2="320" y2="40" stroke="${C.g}" stroke-width="2"/><line x1="180" y1="40" x2="180" y2="190" stroke="${C.g}" stroke-width="2"/>
    <text x="180" y="28" text-anchor="middle" font-weight="600">Account name</text><text x="110" y="60" text-anchor="middle" font-weight="600">Debit (Dr)</text><text x="250" y="60" text-anchor="middle" font-weight="600">Credit (Cr)</text>
    <text x="50" y="90" >Assets ↑, Expenses ↑</text><text x="190" y="90" >Liabilities ↑, Capital ↑, Income ↑</text><text x="50" y="120" >Drawings ↑</text><text x="190" y="120" >Assets ↓, Expenses ↓</text>
    <text x="180" y="180" text-anchor="middle"  fill="${C.g}">Total debits = total credits</text>`, 360, 210)};

  D.finalAccounts = {title: 'How the statements fit together', caption: 'Revenue less cost of sales is gross profit; less expenses is profit for the year. That profit flows into equity on the statement of financial position.',
    svg: wrap(`<g font-weight="600"><rect x="30" y="30" width="130" height="34" fill="${C.d}" fill-opacity=".2" stroke="${C.g}"/><text x="95" y="52" text-anchor="middle">Revenue</text><rect x="30" y="78" width="130" height="34" fill="${C.r}" fill-opacity=".2" stroke="${C.g}"/><text x="95" y="100" text-anchor="middle">− Cost of sales</text><rect x="30" y="126" width="130" height="34" fill="${C.s}" fill-opacity=".25" stroke="${C.g}"/><text x="95" y="148" text-anchor="middle">= Gross profit</text><rect x="30" y="174" width="130" height="34" fill="${C.r}" fill-opacity=".2" stroke="${C.g}"/><text x="95" y="196" text-anchor="middle">− Expenses</text>
    <rect x="200" y="78" width="130" height="34" fill="${C.s}" fill-opacity=".25" stroke="${C.g}"/><text x="265" y="100" text-anchor="middle">Profit for year</text><path d="M160 191 L200 191 L200 112" fill="none" stroke="${C.g}" marker-end="url(#a)"/><rect x="200" y="140" width="130" height="34" fill="${C.d}" fill-opacity=".2" stroke="${C.g}"/><text x="265" y="162" text-anchor="middle">Equity (SoFP)</text><path d="M265 112 V140" stroke="${C.g}"/></g>`, 360, 230)};

  window.DIAGRAMS = D;
})();
