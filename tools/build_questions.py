"""Parse every question paper (QP) into questions.json.

Needs the `pdftotext` CLI (poppler) on PATH. Run from anywhere:
    python tools/build_questions.py
"""
import json
import re
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from topics import command_word, question_type, topics_for  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
MANIFEST = ROOT / "manifest.json"
OUT = ROOT / "questions.json"

NOISE = re.compile(
    r"^(\.{4,}|DO NOT WRITE|\*P\d+A\d+\*|Turn over|BLANK PAGE|\d{1,2}\s+\*P\d+|\*P\d+A\d+\*\s*\d*$|"
    r"If you answer Question|Source material|put a cross|Answer ALL|Write your answers|Questions must be|put a line through|Do not write|"
    r"TOTAL FOR (SECTION|PAPER)|SECTION [A-Z]\b|Read the following|\(Total for Question \d+ = \d+ marks?\)$)",
    re.I,
)
TOTAL_RE = re.compile(r"Total for Question (\d+) = (\d+) marks?", re.I)
QSTART_RE = re.compile(r"^(\d{1,2})\s+(?:\(([a-z])\)\s*)?(\S.*)?$")
PART_RE = re.compile(r"^(?:\d{1,2}\s+)?\(([a-z])\)\s*(.*)$")
MARKS_RE = re.compile(r"\((\d{1,2})\)\s*$")
COVER_END = re.compile(r"cross in a box|put a line through|mark your new answer|Answer ALL questions", re.I)
SPACES = re.compile(r"\s+")
JUNK_RE = re.compile(
    r"DO NOT WRITE IN THIS AREA|P\d{5}A\s*\d*|Please check the examination details.*?(?=Answer|\Z)|Write your answers? in the space provided\.?|"
    r"Read Extracts? [A-Z][^.]*? before answering Question \d+\.?|Answer (ALL|THREE|TWO|ONE) questions?[^.]*\.|"
    r"Indicate which question you are answering[^.]*\.|If you change your mind[^.]*\.|Indicate which question[^.]*\.",
    re.I,
)
MAX_TEXT = 700


def pdf_pages(path: Path) -> list[str]:
    res = subprocess.run(["pdftotext", "-layout", str(path), "-"], capture_output=True, check=True)
    return res.stdout.decode("utf-8", errors="replace").split("\f")


def clean(text: str) -> str:
    text = JUNK_RE.sub(" ", text.replace("�", ""))
    return SPACES.sub(" ", text).strip()


def split_block(n: int, tot: int, lines: list[tuple[int, str]]) -> list[dict]:
    """One block = every line since the previous "Total for Question" line."""
    stem: list[str] = []
    parts: list[dict] = []
    cur: dict | None = None
    first = True
    for pno, s in lines:
        if first:
            qm = QSTART_RE.match(s)
            if qm and int(qm.group(1)) == n:
                s = ((f"({qm.group(2)}) " if qm.group(2) else "") + (qm.group(3) or "")).strip()
                if not s:
                    continue
            first = False
        pm = PART_RE.match(s)
        want = "a" if cur is None else chr(ord(cur["part"]) + 1)
        if pm and cur is not None and pm.group(1) <= cur["part"]:
            break  # the paper repeats the question on its answer pages
        if pm and pm.group(1) == want:
            cur = {"part": pm.group(1), "page": pno, "buf": [pm.group(2)], "marks": 0, "end": 0}
            parts.append(cur)
            continue
        target = cur["buf"] if cur else stem
        mm = MARKS_RE.search(s)
        if cur is not None and mm and (s == mm.group(0) or len(s) > 4):
            body = s[: mm.start()].strip()
            if body:
                target.append(body)
            cur["marks"] += int(mm.group(1))
            cur["end"] = len(target)
            continue
        target.append(s)
    stem_text = clean(" ".join(stem))
    if not parts:
        text = stem_text[-MAX_TEXT:]
        return [{"q": n, "part": "", "marks": tot, "page": lines[0][0] if lines else 0, "stem": "", "text": text}] if text else []
    unmarked = [p for p in parts if not p["marks"]]
    if len(unmarked) == 1 and tot > sum(p["marks"] for p in parts):
        unmarked[0]["marks"] = tot - sum(p["marks"] for p in parts)  # its "(n)" line was lost
    out = []
    for p in parts:
        text = clean(" ".join(p["buf"][: p["end"] or len(p["buf"])]))[:MAX_TEXT]
        if text and p["marks"]:
            out.append({"q": n, "part": p["part"], "marks": p["marks"], "page": p["page"], "stem": stem_text[:MAX_TEXT], "text": text})
    return out


def parse_paper(pages: list[str]) -> list[dict]:
    """Return one record per sub-part (or per whole question when it has none)."""
    out: list[dict] = []
    seen: set[int] = set()
    block: list[tuple[int, str]] = []
    for pno, raw in enumerate(pages, 1):
        for line in raw.splitlines():
            s = line.strip()
            if not s:
                continue
            tm = TOTAL_RE.search(s)
            if tm:
                n = int(tm.group(1))
                if n not in seen:
                    seen.add(n)
                    out.extend(split_block(n, int(tm.group(2)), block))
                block = []
                continue
            if not seen and COVER_END.search(s):  # everything before the first instruction line is the cover page
                block = []
                continue
            if NOISE.match(s):
                continue
            block.append((pno, s))
    return out


def build_record(f: dict, rec: dict, idx: int) -> dict:
    subject = f["sub"]
    text = rec["text"]
    full = (rec["stem"] + " " + text).strip()
    cmd = command_word(text) or command_word(rec["stem"])
    label = f"{rec['q']}" + (f"({rec['part']})" if rec["part"] else "")
    return {
        "id": f"{f['y']}-{f['s']}-{subject[:3]}-U{f['u']}{f['v']}-{label}",
        "sub": subject,
        "y": f["y"],
        "s": f["s"],
        "u": f["u"],
        "v": f["v"],
        "q": rec["q"],
        "part": rec["part"],
        "marks": rec["marks"],
        "page": rec["page"],
        "cmd": cmd,
        "type": question_type(cmd, rec["marks"], full),
        "topics": topics_for(subject, full),
        "stem": rec["stem"],
        "text": text,
    }


def main() -> None:
    files = json.loads(MANIFEST.read_text(encoding="utf-8"))["files"]
    qps = [f for f in files if f["t"] == "QP"]

    def work(f: dict) -> list[dict]:
        recs = parse_paper(pdf_pages(ROOT / f["p"]))
        return [build_record(f, r, i) for i, r in enumerate(recs)]

    with ThreadPoolExecutor(8) as ex:
        results = list(ex.map(work, qps))
    questions = [q for r in results for q in r]
    OUT.write_text(json.dumps(questions, separators=(",", ":"), ensure_ascii=False), encoding="utf-8")
    empty = [f["p"] for f, r in zip(qps, results) if not r]
    print(f"{len(questions)} questions from {len(qps)} papers -> {OUT.name}")
    if empty:
        print("NO QUESTIONS PARSED:", *empty, sep="\n  ")


if __name__ == "__main__":
    main()
