"""Scan <year>/<series>/<Subject>/*.pdf and write manifest.json for the dashboard.

Run from anywhere:  python tools/build_manifest.py
Re-run whenever PDFs are added, moved or removed, then commit manifest.json.
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
NAME = re.compile(r"^(?P<subject>[A-Za-z]+)_(?P<year>\d{4})_(?P<series>[A-Za-z]+)_U(?P<unit>\d)(?P<variant>[A-Z]?)_(?P<type>QP|MS)\.pdf$")


def build() -> list[dict]:
    files = []
    for pdf in sorted(ROOT.glob("[0-9][0-9][0-9][0-9]/*/*/*.pdf")):
        m = NAME.match(pdf.name)
        if not m:
            raise SystemExit(f"Unexpected file name: {pdf.relative_to(ROOT)}")
        files.append({
            "p": pdf.relative_to(ROOT).as_posix(),
            "sub": m["subject"],
            "y": int(m["year"]),
            "s": m["series"],
            "u": int(m["unit"]),
            "v": m["variant"],
            "t": m["type"],
            "b": pdf.stat().st_size,
        })
    return files


if __name__ == "__main__":
    data = build()
    (ROOT / "manifest.json").write_text(json.dumps({"files": data}, separators=(",", ":")), encoding="utf-8")
    print(f"manifest.json: {len(data)} files")
