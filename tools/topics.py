"""Topic keyword rules and question-type rules used by build_questions.py.

Each topic is (name, regex). A question can match several topics.
Edit here, then re-run:  python tools/build_questions.py
"""
import re

I = re.IGNORECASE

TOPICS = {
    "Economics": [
        ("Elasticity", r"elastic|\bPED\b|\bYED\b|\bXED\b|\bPES\b"),
        ("Supply and demand", r"\bdemand\b|\bsupply\b|equilibrium|price mechanism|consumer surplus|producer surplus"),
        ("Externalities", r"externalit|external (cost|benefit)|social (cost|benefit)|private (cost|benefit)"),
        ("Market failure", r"market failure|public good|merit good|demerit|information failure|asymmetric|free.?rider|non.?rival|non.?exclud|common pool"),
        ("Government intervention", r"subsid|indirect tax|\btax(es|ation)?\b|minimum price|maximum price|price (ceiling|floor)|tradeable|tradable|pollution permit|buffer stock|regulat|nudge"),
        ("Costs, revenue and profit", r"average cost|marginal cost|total cost|fixed cost|variable cost|economies of scale|diseconomies|diminishing (marginal )?returns|production function|short run|long run|average revenue|marginal revenue|\bprofit\b"),
        ("Market structures", r"monopol|oligopol|perfect(ly)? competi|contestab|price discriminat|collu|cartel|barriers? to entry|game theory|concentration ratio|\bmerger"),
        ("Labour markets", r"\bwage|labour market|trade union|derived demand|mobility of labour|\bunemploy"),
        ("Efficiency", r"allocative|productive efficien|dynamic efficien|x.?inefficien|efficien"),
        ("Behavioural economics", r"behavioural|\bbias\b|rational|bounded|loss aversion|herd|anchoring|choice architecture|heuristic"),
        ("Opportunity cost and PPF", r"opportunity cost|production possibilit|\bPPF\b|scarcity|specialisation|division of labour|capital goods"),
        ("Privatisation and competition policy", r"privatis|nationalis|competition policy|deregulat|natural monopoly"),
        ("AD/AS and the multiplier", r"aggregate demand|aggregate supply|\bAD\b|\bAS\b|\bLRAS\b|\bSRAS\b|keynes|classical|multiplier|output gap|circular flow|injection|withdrawal"),
        ("Inflation", r"inflation|\bCPI\b|deflation|cost.?push|demand.?pull"),
        ("Economic growth and the cycle", r"economic growth|\bGDP\b|real output|business cycle|recession|\bboom\b|potential output"),
        ("Fiscal policy", r"fiscal|government spending|budget (deficit|surplus)|national debt|public (sector )?(debt|borrowing)|austerity"),
        ("Monetary policy", r"monetary|interest rate|quantitative easing|money supply|central bank|bank rate"),
        ("Supply-side policies", r"supply.?side"),
        ("Balance of payments", r"balance of payments|current account|trade (deficit|surplus)|balance of trade"),
        ("Exchange rates", r"exchange rate|apprecia|deprecia|devalu|revalu|\bforex\b|currency"),
        ("Trade and protectionism", r"tariff|quota|protectionis|trade (agreement|bloc|war)|comparative advantage|\bWTO\b|globalisation|free trade|customs union"),
        ("Development", r"\bHDI\b|human development|development|poverty|\bGini\b|developing|emerging|\baid\b|\bFDI\b|foreign direct|remittance|sustainab"),
        ("Inequality and distribution", r"inequalit|\bLorenz\b|redistribut|income distribution|progressive|regressive|wealth"),
    ],
    "Business": [
        ("Marketing mix and strategy", r"marketing|promotion|\bprice\b.*strateg|pricing|product life|segment|target market|positioning|branding|\bbrand\b|market research|market share"),
        ("Motivation and leadership", r"motivat|maslow|herzberg|taylor|mayo|leadership|leader|autocratic|democratic|laissez|\bpay\b|reward|empower"),
        ("Organisation and HR", r"hierarch|span of control|delegat|centralis|decentralis|matrix|recruit|training|labour turnover|retention|workforce|\bHR\b|human resource|trade union|flexible working|absentee"),
        ("Entrepreneurs and business forms", r"entrepreneur|business plan|sole trader|franchis|limited liab|partnership|start.?up|social enterprise|business objectives?|aims? and objectives"),
        ("Growth and integration", r"organic|inorganic|merger|takeover|acquisition|integration|economies of scale|diseconomies|joint venture|\bgrowth\b"),
        ("Stakeholders, CSR and ethics", r"stakeholder|\bCSR\b|corporate social|ethic|sustainab|pressure group|conflict"),
        ("Sources of finance", r"source(s)? of finance|\bloan|overdraft|retained profit|share (issue|capital)|venture capital|crowdfund|finance"),
        ("Cash flow", r"cash.?flow|liquidity|working capital|cash forecast"),
        ("Break-even", r"break.?even|margin of safety|contribution"),
        ("Ratios and financial statements", r"\bROCE\b|gearing|profit margin|current ratio|acid test|\bratio|income statement|statement of financial position|balance sheet|return on|financial statement|gross profit|net profit"),
        ("Investment appraisal", r"payback|\bARR\b|\bNPV\b|investment appraisal|discount|average rate of return"),
        ("Operations and quality", r"\blean\b|just.?in.?time|\bJIT\b|kaizen|quality|capacity utilisation|productivity|stock control|inventory|supply chain|efficien|operations|production method|location"),
        ("Strategic tools", r"\bSWOT\b|\bPESTLE?\b|porter|ansoff|boston|decision tree|critical path|\bCPA\b|moving average|time series|\bmission\b|corporate objective|force field"),
        ("Change and culture", r"change management|kotter|lewin|resistance to change|corporate culture|handy|hofstede|organisational culture|innovation|\bR&D\b"),
        ("Global business", r"multinational|\bMNCs?\b|globalisation|protectionis|glocal|offshor|outsourc|trade bloc|\bFDI\b|global (business|market|brand|expansion|strateg)|international (trade|business|market|expansion|expand)"),
        ("External influences", r"economic (climate|environment|growth)|interest rate|inflation|unemployment|legislation|regulation|competition policy|government|\btax"),
    ],
    "Accounting": [
        ("Ledgers and control accounts", r"ledger|journal|trial balance|suspense|control account|bank reconciliation|day book|\berrors?\b|double.?entry"),
        ("Final accounts", r"income statement|statement of financial position|trading account|profit and loss|final accounts|accrual|prepayment|depreciation|irrecoverable|bad debt|provision|net realisable|financial year"),
        ("Partnerships", r"partner|appropriation|goodwill|admission|retire"),
        ("Limited companies and shares", r"\bshare|dividend|debenture|reserve|rights issue|bonus issue|allotment|ordinary share|preference"),
        ("Statement of cash flows", r"statement of cash flows?|cash flow"),
        ("Ratio analysis", r"\bratio|\bROCE\b|gearing|liquidity|profitab|return on|interpret|inventory turnover|receivable days|payable days"),
        ("Costing and marginal costing", r"marginal cost|absorption|contribution|overhead|standard cost|variance|cost (card|unit)|break.?even|margin of safety"),
        ("Budgeting", r"budget"),
        ("Investment appraisal", r"payback|\bNPV\b|\bARR\b|\bIRR\b|investment appraisal|discount"),
        ("Non-current assets and inventory", r"non.?current asset|disposal|revaluation|inventory|\bFIFO\b|\bAVCO\b|valuation"),
        ("Incomplete records", r"incomplete record|single entry|statement of affairs"),
        ("Not-for-profit organisations", r"club|society|receipts and payments|subscription"),
        ("Concepts and standards", r"concept|\bIAS\b|prudence|going concern|accounting standard|ethic|users? of (the )?(financial )?(accounts|statements)|stakeholder|regulat"),
    ],
}

COMMAND_WORDS = [
    "Which one", "Define", "State", "Identify", "Calculate", "Construct", "Draw", "Prepare", "Complete",
    "Outline", "Explain", "Analyse", "Examine", "Compare", "Discuss", "Justify", "Recommend",
    "Evaluate", "Assess", "To what extent",
]
COMMAND_RE = re.compile(r"\b(" + "|".join(COMMAND_WORDS) + r")\b", I)

QTYPE_LABELS = {
    "mcq": "Multiple choice",
    "define": "Define / identify",
    "calculate": "Calculation",
    "diagram": "Diagram",
    "prepare": "Prepare accounts / statements",
    "explain": "Explain / analyse (4–6)",
    "discuss": "Discuss / examine (8–10)",
    "evaluate": "Assess / evaluate (12+)",
}


def command_word(text: str) -> str:
    m = COMMAND_RE.search(text)
    return m.group(1).title() if m else ""


def question_type(cmd: str, marks: int, text: str) -> str:
    c = cmd.lower()
    if c == "which one":
        return "mcq"
    if c in ("calculate",):
        return "calculate"
    if c in ("prepare", "complete"):
        return "prepare"
    if c in ("draw", "construct") or (re.search(r"diagram|graph", text, I) and marks <= 6 and c not in ("define", "state")):
        return "diagram"
    if c in ("define", "state", "identify") or marks <= 2:
        return "define"
    if marks >= 12 or c in ("assess", "evaluate", "justify", "recommend", "to what extent"):
        return "evaluate" if marks >= 10 else ("discuss" if marks >= 7 else "explain")
    if marks >= 7:
        return "discuss"
    return "explain"


def topics_for(subject: str, text: str) -> list[str]:
    return [name for name, rx in TOPICS[subject] if re.search(rx, text, I)]
