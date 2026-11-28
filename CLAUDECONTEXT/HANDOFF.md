# HANDOFF 2026-11-28
GOAL: Edexcel IAL static site: papers, topic stats, notes, ZIP download; modular for new subjects.
STATE: done (committed + pushed 370c822)
DONE: all 52 notes (notes/<subject>/*.json) enriched via agents: explain, terms, worked example, quick check, fact-fixes; notes.html renders them; notes/pdf rebuilt (55 + 3 _all, quick-check answers open); real ZIP test OK (Accounting + papers: 115 entries); link audit 107 files OK; mobile 375 no overflow, nav wraps (assets/site.css), topic tap scrolls to note; docs/DATA-FORMATS.md updated.
IN PROGRESS: none
NEXT: 1. optional: diagrams for 34 topics without; Accounting standard costing topic; index.html onto common.js.
FILES: notes/, notes.html, assets/*, docs/, download.html, tools/*
RUN: python -m http.server 8765 ; python tools/build_note_pdfs.py (~3 min)
GOTCHAS: site.css global svg stroke -> chart SVGs need stroke:none; no class/style in diagrams; D.finalAccounts missing url(#a) marker (harmless); index.html own subject lists + CDN JSZip.
OPEN QUESTIONS: content fact-checked from agents' knowledge, not official textbooks (unreadable); IRR maybe outside 2018 spec; Accounting "Incomplete records" has no tagged past questions.
