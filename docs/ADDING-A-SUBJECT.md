# Adding a subject (example: Physics)

1. **Papers**: add PDFs as `<year>/<Series>/Physics/Physics_<year>_<Series>_U<n><v>_<QP|MS>.pdf`. Run `python tools/build_manifest.py`.
2. **Colour**: `assets/site.css` add `--phys:#...` to `:root` (check AA contrast on white).
3. **Subject list**: `assets/common.js` add `Physics: 'var(--phys)'` to `SUBJECT_COLOR`. All pages except index pick it up.
4. **index.html**: add the subject to `SUBJECT_ORDER`, `SUBJECT_COLOR`, `SUBJECT_ALIAS` (about line 218).
5. **Topics**: `tools/topics.py` add `"Physics": [("Topic name", r"regex"), ...]`. Then `python tools/build_questions.py` (needs `pdftotext`). Check the untagged share in `questions.json`.
6. **Notes**: add `Physics` to `notes/index.json`, then one `notes/physics/<slug>.json` per topic (see DATA-FORMATS). Optional: diagrams in `assets/diagrams.js`, worked examples in `guide.json`.
7. **PDFs**: serve the site and run `python tools/build_note_pdfs.py` (see REBUILD).
8. Open `notes.html`, `topics.html`, `download.html`; confirm the subject appears, a topic loads, a ZIP builds.

Not needed: any change to `download.html`, `notes.html`, `topics.html`, `bundle.html`, `drill.html`.
