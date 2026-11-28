# Rebuild and test

Python 3.10+. `pdftotext` (poppler) on PATH for questions. Chrome for PDFs.

| Task | Command |
|---|---|
| Papers changed | `python tools/build_manifest.py` |
| Topic rules or papers changed | `python tools/build_questions.py` |
| Tests for question parser | `python -m unittest tools.test_build_questions` |
| Notes changed | serve, then `python tools/build_note_pdfs.py` (~3 min) |

Serve locally (needed for PDFs and preview): `python -m http.server 8765` from the repo root.

`build_note_pdfs.py` prints each Chrome page to `notes/pdf/`. Change the `CHROME` path at the top if Chrome is elsewhere. Re-run after any edit to a note, diagram, `stats.js` or print CSS in `notes.html`.

Check PDFs: `pip install pymupdf`, render pages to PNG, look for missing text, clipped charts, headings alone at page bottom.

Commit the generated JSON and `notes/pdf/` so GitHub Pages and the ZIP download can serve them.
