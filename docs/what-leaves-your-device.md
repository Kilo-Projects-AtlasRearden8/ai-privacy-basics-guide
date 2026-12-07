# What leaves your device when you use AI?

If you are nervous about AI privacy, the first question to answer is simple: what actually leaves your device when you chat with an AI? This guide walks through the data that travels, the data that stays behind, and the difference between cloud AI and local AI - in plain English, with no jargon unless we explain it first.

## Cloud AI: your conversation goes somewhere else

When you use a cloud AI tool - for example, ChatGPT, Claude, Gemini, or Copilot - what you type is sent over the internet to the company's servers. The server generates a reply and sends it back. That means several pieces of information leave your device:

- **The text you type.** Your prompts, questions, and anything you paste in - names, addresses, work notes, client details - travel to the AI provider's servers.
- **The AI's reply.** The response comes back to you, but a copy is usually stored on the provider's side too.
- **Your account information.** If you are logged in, the provider links the conversation to your email address or account.
- **Device and connection details.** Your IP address, browser type, operating system, and approximate location may be logged with the request.
- **Metadata.** When you sent the message, how long it was, and which features you used are typically recorded.

This is not automatically dangerous. Most major AI providers are legitimate businesses with security teams, privacy policies, and legal obligations. But "not dangerous by default" is not the same as "private." Once your words are on someone else's server, you are trusting that company's security, its employees, its future business decisions, and the laws of the countries where its servers sit.

## What providers may do with your data

Different providers handle your data differently, and their policies change over time. Common possibilities include:

- **Storing your conversation history** so you can revisit past chats.
- **Using your inputs to train or improve future AI models.** This is the one most people worry about. If your words become part of training data, concepts or phrases from your writing could influence how the model behaves later - and in rare cases, a model might even repeat something close to what you wrote.
- **Having human reviewers read samples.** Some providers say human trainers may review conversations to improve quality or safety.
- **Sharing data with service providers.** Cloud hosting, security, or analytics vendors may see limited data as part of operating the service.
- **Retaining data after you delete your chat.** Deleting a conversation from your screen often deletes your view of it, but the provider may keep a copy in backups or logs for a period of time.

The exact rules depend on the provider, the plan you pay for (free versus paid versus enterprise), and whether you have changed your settings. That is why the next guide in this manual shows you how to opt out where possible.

## Local AI: nothing leaves your device

Local AI runs the model entirely on your own computer, phone, or tablet. Tools like Ollama, LM Studio, and similar software download the AI model to your device and run it there. When you chat with a local model:

- Your prompts never leave your device.
- No account is required.
- No internet connection is needed after the model is downloaded.
- No company sees your conversations.

The trade-offs: local models are usually smaller and less capable than the biggest cloud models, they need enough disk space and memory to run, and you are responsible for keeping the software updated. For private writing, personal notes, or anything sensitive, local AI is the strongest privacy option available today.

## A realistic example

Imagine a freelance bookkeeper who wants help categorizing a list of client expenses.

With cloud AI, she copies the expense list - including client names and dollar amounts - into a web chatbot. That list now lives on the AI provider's servers, subject to that provider's retention and training policies.

With local AI, she runs a model on her own laptop with Ollama or LM Studio. She pastes the same list, gets the same kind of help, and the list never leaves her computer.

The help might look similar. The privacy picture is completely different.

## How to think about it

You do not need to avoid cloud AI entirely. You do need to know when your data is leaving your device so you can make an informed choice:

- **Use cloud AI for** public information, brainstorming, general writing, and anything you would feel comfortable writing in an email.
- **Use local AI for** personal notes, client details, health information, financial records, or anything you would not want stored on someone else's server.
- **Check the settings** before you paste anything sensitive. The next guide shows how to opt out of training for the most popular cloud AI tools.

This guide is part of the AI Privacy Basics manual from Asdale Dynamics, LLC. Read the companion guides: [how to opt out of AI training](opt-out-of-training.md), [local-only AI options](local-only-ai.md), and the [printable safety checklist](safety-checklist.md).

Education only. Not medical, legal, or financial advice.
