# Local-only AI options

Local AI means running an AI model entirely on your own device - your laptop, desktop, or phone - instead of sending your words to a company's servers. Nothing you type leaves your computer. No account is required. After you download the model, you do not even need an internet connection.

This guide covers the most beginner-friendly local AI tools, how to pick one, and what to expect.

## Why go local

- **Privacy.** Your prompts, notes, and files stay on your device. No provider sees them.
- **No account.** No email, no phone number, no login.
- **Offline.** Works on a plane, in a coffee shop, or anywhere without internet.
- **Free.** Most local AI tools and models are free to download and use.
- **Permanent access.** You are not locked out if a company changes its pricing, terms, or availability.

The trade-offs:

- **Size and capability.** Local models are usually smaller than the biggest cloud models. They are excellent for writing, summarizing, brainstorming, coding help, and private notes, but may be less polished for complex reasoning.
- **Hardware.** You need enough disk space (a few gigabytes per model) and memory (RAM). A recent laptop with 8-16 GB of RAM can run many small models comfortably.
- **You manage updates.** You download newer models when you want them.

## Ollama

Ollama is a command-line-friendly tool that downloads and runs AI models on your computer. It works on macOS, Linux, and Windows (via WSL2 or the Ollama desktop app).

What to do:

1. Go to ollama.com and download Ollama for your operating system.
2. Install it and open the app or terminal.
3. Run a model. In your terminal, type:

   ```bash
   ollama run llama3.2
   ```

   The first time, Ollama downloads the model (a few hundred megabytes to several gigabytes, depending on the model). After that, it stays on your computer.
4. Type your prompt and press Enter. The model replies right there in your terminal.
5. Type `/bye` to exit, or close the window.

Popular small models to try:

- `llama3.2` - a capable general model, good for beginners.
- `phi3` - small and fast, works well on modest computers.
- `gemma2` - Google's open model, strong for writing tasks.

To see what you have downloaded: `ollama list`. To remove a model: `ollama rm <model-name>`.

Ollama is a great starting point if you are comfortable copying one command into a terminal.

## LM Studio

LM Studio is a desktop app with a visual interface - no terminal required. It works on macOS, Windows, and Linux.

What to do:

1. Download LM Studio from lmstudio.ai and install it.
2. Open the app and click the model download or "discover" icon.
3. Browse models and download one. Look for "GGUF" versions, which run well on consumer hardware. A 2 B to 7 B parameter model is a good starting size for most laptops.
4. Once downloaded, open the chat screen, choose your model from the dropdown, and start typing.
5. Your conversation stays inside the app on your computer.

LM Studio is ideal if you want buttons and sliders instead of commands.

## Other options worth knowing

- **Jan** - an open-source desktop app similar to LM Studio, works offline.
- **GPT4All** - a free desktop app focused on privacy, with models you can download and chat with locally.
- **Ollama + a web interface** - tools like Open WebUI give you a ChatGPT-like look while running Ollama models locally behind the scenes.

You do not need to try them all. Pick Ollama if you like the terminal, or LM Studio/Jan if you prefer an app with buttons.

## Model sizes, explained simply

When you download a model you will see names like `llama3.2:1b`, `llama3.2:3b`, or `llama3.2:70b`. The number is roughly how many "parameters" the model has - think of it as size and memory.

- **1B to 3B (small):** Fast, runs on most laptops, good for simple writing, summarization, and rewriting.
- **7B to 8B (medium):** The sweet spot for most people. Capable enough for most writing and coding help, runs well on 8-16 GB RAM laptops.
- **70B+ (large):** Very capable, but needs a powerful computer with lots of memory. Usually overkill for personal privacy use.

Start with a 3B or 7B model. You can always download a bigger one later.

## A realistic example

A self-published author wants to rewrite a difficult chapter but does not want her draft uploaded to any cloud service. She installs LM Studio, downloads a 7B model, and pastes her chapter into the local chat. The model suggests edits, and the entire conversation happens on her laptop. Her manuscript never leaves her device.

## Keeping it safe

- Download models only from the official tool or from well-known publishers you recognize.
- Local AI does not protect you from yourself: if you copy local output into a cloud tool later, that data leaves your device.
- Keep your local AI app updated like any other software.

This guide is part of the AI Privacy Basics manual from Asdale Dynamics, LLC. Read the companion guides: [what leaves your device](what-leaves-your-device.md), [how to opt out of AI training](opt-out-of-training.md), and the [printable safety checklist](safety-checklist.md).

Education only. Not medical, legal, or financial advice.
