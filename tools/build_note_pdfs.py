"""Render every note (and one combined PDF per subject) to PDF with headless Chrome.
Needs the site served locally:  python -m http.server 8765   then:  python tools/build_note_pdfs.py
Output: notes/pdf/<subject>/<slug>.pdf and notes/pdf/<subject>/_all.pdf
"""
import json, subprocess, sys, urllib.parse
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
BASE = "http://localhost:8765/notes.html"


def pdf(url: str, out: Path) -> None:
    out = out.resolve(); out.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--no-pdf-header-footer",
                    "--virtual-time-budget=15000", f"--print-to-pdf={out}", url],
                   check=True, capture_output=True, timeout=120)
    if not out.exists() or out.stat().st_size < 2000:
        sys.exit(f"bad pdf: {out}")


def main() -> None:
    idx = json.loads((ROOT / "notes" / "index.json").read_text(encoding="utf8"))
    for sub, topics in idx.items():
        d = ROOT / "notes" / "pdf" / sub.lower()
        for t in topics:
            pdf(f"{BASE}?pdf=1#{urllib.parse.quote(sub)}/{t['f']}", d / f"{t['f']}.pdf")
        pdf(f"{BASE}?all={sub}", d / "_all.pdf")
        print(sub, len(topics), "topics + combined")


if __name__ == "__main__":
    main()
