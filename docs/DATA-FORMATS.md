# Data formats

## manifest.json
`{files:[{p, sub, y, s, u, v, t, b}]}`. `p` path, `sub` subject, `y` year, `s` series (Jan/June/Oct), `u` unit number, `v` variant letter or "", `t` "QP" or "MS", `b` bytes.

## questions.json
Array of `{id, sub, y, s, u, v, q, part, marks, page, cmd, type, topics[], stem, text}`.
`type` is one of `mcq define calculate diagram prepare explain discuss evaluate`. `topics` are names from `tools/topics.py`. `page` = page in the QP PDF.

## guide.json
`{types:{...}, topics:{Subject:{Topic:{q, a[], marks, type}}}}`. `q` question, `a` model answer paragraphs.

## notes/index.json
`{Subject:[{t:"Topic name", f:"slug"}]}`. Order = order shown. `t` must equal the topic name in `topics.py` so statistics link up.

## notes/<subject lower>/<slug>.json
```json
{"title":"", "explain":["plain-English paragraph"], "key":["bullet"],
 "terms":[{"t":"term","d":"one-sentence definition"}],
 "formulas":["PED = %ΔQd / %ΔP"],
 "example":{"title":"scenario","steps":["step with real numbers"]},
 "eval":["bullet"], "trap":"common mistake",
 "check":[{"q":"self-test question","a":"short answer"}],
 "diagrams":["elasticity"]}
```
`explain`, `terms`, `example`, `check`, `formulas`, `diagrams` are optional (the page skips what is missing). Plain text only, no HTML. In PDFs the `check` answers are printed open. `diagrams` ids must exist in `assets/diagrams.js`.

## assets/diagrams.js
`window.DIAGRAMS[id] = {title, caption, svg}`. Build `svg` with the helpers `axes line curve guide dot poly label wrap` on a 0..100 grid. Text colour comes from `currentColor`; do not add classes or `<style>` (print CSS would hide them).
