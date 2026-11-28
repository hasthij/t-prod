# Structure

```
<year>/<Series>/<Subject>/<Subject>_<year>_<Series>_U<unit><variant>_<QP|MS>.pdf   past papers
manifest.json        list of every paper PDF          (tools/build_manifest.py)
questions.json       every question, tagged by topic  (tools/build_questions.py)
guide.json           per-topic answer guide + worked example
notes/index.json     topic list per subject
notes/<subject>/<slug>.json   one note per topic
notes/pdf/<subject>/<slug>.pdf, _all.pdf   generated PDFs (tools/build_note_pdfs.py)
assets/
  site.css           shared styles, subject colour vars (--econ --bus --acc)
  common.js          SUBJECT_COLOR, SUBJECTS, nav, helpers (every page loads it)
  stats.js           topic statistics + charts (topics.html, notes.html)
  diagrams.js        SVG diagrams, window.DIAGRAMS[name]
  zip.js             tiny store-only ZIP writer (download.html)
tools/               Python build scripts + topics.py (regex rules) + tests
docs/                these files
```

## Pages

| Page | Purpose |
|---|---|
| `index.html` | Browse and bundle papers. Self-contained (own inline CSS/nav, CDN JSZip) |
| `topics.html` | Per-topic statistics over time, how to answer |
| `bundle.html` | Download past papers for a topic |
| `drill.html` | Timed random past question |
| `notes.html` | Revision notes; `?all=Subject` prints every topic (used for PDFs) |
| `download.html` | Tick subjects/topics, get one ZIP `Subject/Topic/file.pdf` |

Deep links: `page.html#<Subject>/<Topic name or slug>`.

## Subject list is defined once

`assets/common.js` -> `SUBJECT_COLOR`. Every page except `index.html` derives `SUBJECTS` from it. `index.html` has its own copy (`SUBJECT_ORDER`, `SUBJECT_COLOR`, `SUBJECT_ALIAS`).
