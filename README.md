This README is AI-generated.

Live site: https://Ancient7999.github.io/Semeseter2/

# Semester 2 — Question Banks · Final Exam

GitHub Pages study app for **Semester 2** (Weeks 16–18). Same engine as the Finals site
(`Ancient7999/Finals`), rebuilt around the Semester 2 content in this repository.

**This folder is the uploadable site.** Upload its contents to the root of the repository /
GitHub Pages site and open `index.html`.

## Subjects

| Material | Scope | Extras |
| --- | --- | --- |
| Arabic Language | Units 1–10 | Study notes |
| Biology | Chapters 1, 4–9, 12–16 (12 units) | Study notes · Picture Study (12 diagrams) |
| Chemistry – General | Chapters 1–5 | Study notes · Formula practice · Picture Study (6 diagrams) |
| Chemistry – Organic | Chapters 1–7 | Study notes · Picture Study (8 diagrams) |
| Chemistry – Practical | Labs 01–14 (OSPE) | Study notes · Formula practice · Picture Study (4 diagrams) |
| Communication Skills | Lectures 1–12 | Study notes |
| English for Medicine | Units 7–12 + grammar + Reading | Study notes · Formula practice |
| Islamic Ethics | Topics 1–4 | Study notes |

3,058 questions across 73 unit banks · 81 study-note chapters · 30 picture-study diagrams (60 SVGs:
labelled + blank) · 26 formula generators.

## Files

- `index.html` — the app: subject portal, question banks, study interface, formula practice, picture study, settings
- `formula-practice/index.html` — standalone formula practice page (works from `file://`, no server)
- `content/<Subject>/` — study notes (markdown), fetched fresh per chapter
- `banks/<Subject>/units/*.json` — one file per unit bank (`id, subject, subjectId, title, forms, bank`), fetched only when a set is opened (always fresh, `cache: 'no-store'`)
- `banks/<Subject>/study/` — Picture Study data (`study-images.json`) and SVGs (labelled + `blank/`), for the four diagram subjects
- `data/catalog.json` — materials, per-unit lecture sets, study chapters, formula opt-ins
- `data/sem2-exams.json` — exam dates (Saudi time, `Asia/Riyadh`), read fresh on every load (`[]` = none set)
- `js/`, `css/`, `sem2-theme/`, `fonts/` — app engine, styles, theme and bundled fonts
- `icons/`, `favicon.ico` — Semester 2 icon and per-subject icons (browser tab icon switches with the open subject)
- `.nojekyll` — empty file that tells GitHub Pages to publish the files as they are (no Jekyll build); it must stay in the uploaded root

Developer material (content authoring manifests, compiled scope views, audit reports, tools, raw
source images, per-bank README/Changelog files) lives in the parent dev folder, not in this upload folder.

A `draft` flag in `data/catalog.json` puts the Draft badge on a material card or one of its
sets; `locked` hides it behind "Not available yet".

## Conventions

- Question ids: 3 letters + 5 digits (`BIO01001`, `CHG02001`, …), one `cat` per unit (`BIO_Ch01`, `EGR_Unit07`, …).
- Question types: `mcq`, `multi`, `matching`, `stepped`, `saq` (label/pictures types are supported by the engine but unused).
- Progress is saved only in this browser (localStorage); no accounts.
