# STATUS - AI Privacy Basics Beginner Manual

## What was built

A beginner manual for AI privacy, published by Asdale Dynamics, LLC, consisting of:

- `idea.md` - idea validation with VERDICT: BUILD
- `README.md` - project overview with Usage section (copy-paste commands) and credit to Asdale Dynamics, LLC
- `LICENSE` - MIT License, Copyright (c) 2026 Asdale Dynamics, LLC
- `package.json` - npm project with `npm test` script
- `docs/what-leaves-your-device.md` - what data leaves your device when using AI, cloud vs local AI
- `docs/opt-out-of-training.md` - step-by-step opt-out walkthroughs for ChatGPT, Claude, Gemini, Copilot
- `docs/local-only-ai.md` - Ollama, LM Studio, and other local-only AI options
- `docs/safety-checklist.md` - printable AI safety checklist
- `site/` - static HTML version of the manual: index.html + 4 guide pages + style.css, all interlinked with working local links, plus links to the docs/ markdown sources
- `test/ai-privacy.mjs` - automated tests run with `node --test`
- `STATUS.md` - this file

## How to run it

Open the manual in any browser:

```bash
# macOS
open site/index.html

# Windows
start site/index.html

# Linux
xdg-open site/index.html
```

Or serve the static HTML site locally:

```bash
cd site
python3 -m http.server 8000
# visit http://localhost:8000
```

Read the source guides in `docs/`, or run the automated checks:

```bash
npm test
```

## Verification results

- `npm test`: 7/7 tests pass (node --test, runs offline, no network required)
  - LICENSE contains exact copyright line: `Copyright (c) 2026 Asdale Dynamics, LLC`
  - README has Usage section with copy-paste commands and credits Asdale Dynamics, LLC
  - docs/ contains 4 markdown guides (requirement: 3+)
  - Total docs word count: 3149 words (requirement: 3000+)
  - All 5 site HTML files exist
  - All internal HTML links resolve to existing local files (no broken links)
  - No stubs, TODOs, FIXMEs, placeholders, or lorem ipsum in README or docs
- Static site opens in any browser; links verified working locally

## Known gaps

- The HTML pages contain condensed versions of the guides; the full text is in docs/ (linked from each page)
- Vendor settings menus change over time; opt-out steps may need occasional updates as providers redesign their UIs
- No build step, framework, or backend; this is a static HTML + markdown education project by design
- No .github/workflows files were added, per project constraints
