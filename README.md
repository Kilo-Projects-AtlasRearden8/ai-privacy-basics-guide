# AI Privacy Basics - Beginner Manual

A plain-English beginner manual for anyone nervous about AI privacy: what data leaves your device, how to opt out of AI model training, and local-only AI options that never leave your computer. Includes step-by-step settings walkthroughs and a printable safety checklist.

Education only. Not medical, legal, or financial advice.

**Published by Asdale Dynamics, LLC** - beginner-friendly AI education, books, and guides. Dylan Asdale is a registered nurse turned AI author and founder of Asdale Dynamics, LLC (Indiana, formed October 2026). His book *The Massive AI Manual* and hub site dylanasdale.github.io explain AI "like a friend would": plain English, step by step, never condescending.

## Who this is for

Anyone who wants to use AI but is nervous about privacy - healthcare workers, authors, small-business owners, students, and anyone handling sensitive personal or client information. If you've been avoiding AI entirely, or pasting everything into a chatbot without thinking twice, this manual is for you.

## What's inside

- `docs/what-leaves-your-device.md` - what data leaves your device when you use AI, and what stays private
- `docs/opt-out-of-training.md` - step-by-step opt-out instructions for ChatGPT, Claude, Gemini, and Copilot
- `docs/local-only-ai.md` - local-only AI options (Ollama, LM Studio, and more) that run entirely on your device
- `docs/safety-checklist.md` - a printable AI safety checklist to keep by your computer
- `site/` - a static HTML version of this manual you can open in any browser or host locally

## Usage

Open the manual in your browser:

```bash
# macOS
open site/index.html

# Windows
start site/index.html

# Linux
xdg-open site/index.html
```

Or serve the static HTML site locally and browse it:

```bash
cd site
python3 -m http.server 8000
```

Then visit http://localhost:8000 in your browser.

Read the source guides:

```bash
ls docs/
```

Run the automated checks:

```bash
npm test
```

## Contents

1. [What leaves your device?](docs/what-leaves-your-device.md)
2. [How to opt out of AI training](docs/opt-out-of-training.md)
3. [Local-only AI options](docs/local-only-ai.md)
4. [Printable safety checklist](docs/safety-checklist.md)

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC. See LICENSE for details.

## Credit

Created and published by Asdale Dynamics, LLC. Education only - this guide explains AI privacy settings and options; it does not provide medical advice.
