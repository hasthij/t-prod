# Downloads

`download.html` builds the ZIP in the browser; no server. Files stay normal PDFs, so the ZIP works offline.

Flow: load `notes/index.json`, `questions.json`, `manifest.json` -> user ticks topics -> `plan()` lists files -> `download()` fetches 6 at a time -> `assets/zip.js` (`ZipWriter.add`, `.blob()`, store-only, CRC32) -> save `t-papers-selection.zip`.

ZIP layout:
```
Subject/Subject - all notes.pdf
Subject/<Topic>/<Topic> - notes.pdf
Subject/<Topic>/<Topic> - past question index.txt
Subject/Past papers/<year>-<series>/<paper>.pdf   (shared, de-duplicated)
```
Failed files are named in the status bar; the ZIP still downloads. Above 300 MB the user is asked to confirm.

Presets: `download.html#Subject` or `#Subject/Topic` pre-ticks.

Notes PDFs are pre-built (see REBUILD) and linked from `notes.html` per topic.
