<div align="center">

![Interactive English Vocabulary — interactive vocabulary learning](screenshots/object-atelier-desktop.png)

# Interactive English Vocabulary

**Learn by Interacting, Remember by Doing.**

Word Atlas is an open-source vocabulary app. Try the illustration on the home page, then move from meaning to pronunciation, spelling and recall.

[▶ Live workflow demo](https://rizetngan.github.io/interactive-english-vocabulary/?demo=workflow) · [8-scene interaction gallery](https://rizetngan.github.io/interactive-english-vocabulary/?demo=gallery) · [Launch app](https://rizetngan.github.io/interactive-english-vocabulary/) · [简体中文](README.zh-CN.md) · [Content packs](docs/content-packs.md) · [Architecture](docs/architecture.md)

[![License: GPL v3+](https://img.shields.io/badge/license-GPL--3.0--or--later-blue.svg)](LICENSE)
![Platform: Web](https://img.shields.io/badge/platform-Web-orange)
![No dependencies](https://img.shields.io/badge/runtime-dependency%20free-green)

</div>

## See the learning workflow

[![Actual browser-recorded learning workflow](screenshots/workflow.gif)](https://rizetngan.github.io/interactive-english-vocabulary/?demo=workflow)

Try **pour**, **compare** and **repair** in the guided workflow. The eight-scene gallery offers drag, click, multi-step and keyboard interactions without changing your regular learning progress.

| Pour · liquid movement | Repair · cause and effect |
| --- | --- |
| ![Pour](screenshots/demo-pour.png) | ![Repair](screenshots/demo-repair.png) |
| ![Compare](screenshots/demo-compare.png) | ![Balance](screenshots/demo-balance.png) |

## What makes it different

Interactive English Vocabulary guides learners from meaning to spelling and independent recall. A configurable content pack drives the same learning engine, rather than hard-coding a curriculum into the application.

- Eight interactive meaning scenes with drag, click and multi-step interactions. Below and pour use layered WebP artwork; the six existing scene mechanics and generic choices are preserved.
- Whole-word pronunciation, spelling groups and listening cloze.
- Active recall followed by optional group dictation, immediately or later.
- Spaced review, independent mastery tracking and resume support.
- Local progress, JSON backup and isolated custom vocabulary packs.
- Responsive web interface, without an account or application backend.

## Experience

| Atlas home on mobile | Meaning lesson on mobile |
| --- | --- |
| ![Shoes and shelf](screenshots/object-atelier-mobile.png) | ![Pour interaction after completing the scene](screenshots/word-atlas-lesson-mobile.png) |

The scene also has a visible tap or keyboard action. The same learning progress and backup tools remain available.

| Meaning & visual choices | Listening & spelling |
| --- | --- |
| ![Meaning activity](screenshots/study-1280.png) | ![Spelling activity](screenshots/spelling.png) |

| Vocabulary exploration | Learning progress |
| --- | --- |
| ![Vocabulary exploration](screenshots/explore.png) | ![Learning progress](screenshots/growth.png) |

## Quick start

Install [Node.js 22 or later](https://nodejs.org/), then run:

```sh
git clone https://github.com/rizetngan/interactive-english-vocabulary.git
cd interactive-english-vocabulary
npm start
```

Open **http://127.0.0.1:4173** in a modern browser. No npm install or API key is required. You can also download the source archive, extract it and run npm start in that folder. Use HTTP rather than opening index.html directly because the app loads ES modules and JSON.

## Learning flow

```mermaid
flowchart LR
    A[Understand meaning] --> B[Hear the word and inspect spelling]
    B --> C[Listening cloze]
    C --> D[Active recall]
    D --> E[Group dictation]
    E --> F[Spaced review]
    E --> G[Defer dictation]
    G --> E
```

Only unassisted full-word spelling earns independent spelling mastery. Stability requires successful practice across multiple days. Partial spelling or assisted practice is not treated as independent mastery.

## Use your own vocabulary

Open **My Progress / 我的进步 → 导入自定义词库** and import a JSON file following the [content pack format](docs/content-packs.md). The included example contains 22 words across five topics. The interface is currently Chinese, with English target vocabulary.

## Development

```sh
npm test
```

The app uses native ES modules, CSS, WebP and SVG, browser speech synthesis and local storage. Static hosting over HTTPS is supported. No build step is needed.

## Upgrade from Vocab Garden

This is the same project under a clearer name. Existing browser progress and older JSON backups remain compatible on the same browser and origin. The internal pack identity and storage keys are intentionally unchanged.

## Scope and license

The public engine and original public demo content are licensed under GPL-3.0-or-later. The private 475-word curriculum, remaining bespoke illustrations, photo collection, and recorded phoneme audio are not distributed. Eight selected original vector scenes are public. Demo spelling groups are illustrative, not individually teacher-reviewed phonics recordings. Whole-word pronunciation depends on available browser/OS speech voices.

© 2026 Rizet Ngan. See [LICENSE](LICENSE) and [third-party notices](THIRD_PARTY_NOTICES.md).
