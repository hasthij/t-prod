# T-Papers docs

Static site (plain HTML/CSS/JS, no build step) for Edexcel IAL past papers, topic statistics, notes and downloads. Hosted on GitHub Pages.

| File | Read it for |
|---|---|
| [STRUCTURE.md](STRUCTURE.md) | Every file and folder, what it does |
| [DATA-FORMATS.md](DATA-FORMATS.md) | JSON shapes: `manifest`, `questions`, `guide`, notes, diagrams |
| [ADDING-A-SUBJECT.md](ADDING-A-SUBJECT.md) | Step by step: add Physics (or anything) |
| [REBUILD.md](REBUILD.md) | Commands to regenerate data and PDFs, local server, tests |
| [DOWNLOADS.md](DOWNLOADS.md) | How the ZIP download and notes PDFs work |

Rule of thumb: pages are generic and read everything from JSON. Subject-specific content lives only in data files and `tools/topics.py`.
