# 🗜️ PromptSqueeze — Smart AI Prompt Compressor

<p align="center">
  <img src="https://img.shields.io/badge/PROMPT-SQUEEZE-6366F1?style=for-the-badge&logo=cpu&logoColor=white" height="40" alt="PromptSqueeze Banner" />
</p>

<p align="center">
  <strong>SQUEEZE! OPTIMIZE! SAVE!</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/build-passing-emerald?style=flat-square" alt="Build passing" />
  <img src="https://img.shields.io/badge/vercel-ready-black?style=flat-square&logo=vercel" alt="Vercel Ready" />
  <img src="https://img.shields.io/badge/release-v1.0.0--beta-orange?style=flat-square" alt="Release Version" />
  <img src="https://img.shields.io/badge/license-MIT-blue?style=flat-square" alt="License MIT" />
</p>

**PromptSqueeze** is a *smart prompt compressor* you can run locally or deploy instantly to serverless clouds. It squeezes long articles, heavy developer transcripts, legal agreements, and massive rulesets by up to 90% while keeping every single rule, variable, and parameter intact. The gateway sits strictly behind secure server-side proxies, meaning your confidential API keys are never exposed to client browsers.

If you want an elegant, lightweight companion that saves immediate token context cost while preserving 100% of your rules, this is it.

*Supported LLMs include: ChatGPT (GPT-4o, o1), Claude 3.5 Sonnet, Google Gemini Pro, DeepSeek, and custom developer instructions.*

---

<p align="center">
  <a href="#quick-start">Getting Started</a> ·
  <a href="#github--vercelized-deployment">Vercel Deploy</a> ·
  <a href="#features">Features</a> ·
  <a href="#how-it-works">How It Works</a> ·
  <a href="#faq">FAQ</a>
</p>

---

## 🚀 Quick Start

To run PromptSqueeze locally in your workspace or prepare for connected repository commits, follow these streamlined steps:

### Preferred Setup
Run standard Node commands in your terminal to boot up front-end client rendering and typescript server-side API engines simultaneously in under 10 seconds:

```bash
# 1. Clone the repository
git clone https://github.com/your-username/prompt-squeeze.git
cd prompt-squeeze

# 2. Install dependencies
npm install

# 3. Create env file and configure your API Key
echo "GEMINI_API_KEY=your_gemini_api_key_here" > .env

# 4. Spin up the dev helper server
npm run dev
```
Once booted, navigate directly to **`http://localhost:3000`** inside your favorite browser!

---

## 📦 GitHub & Vercelized Deployment

PromptSqueeze is designed to be fully compatible with automated **Vercel** serverless deploys. Because the architecture uses a single unified build step, Vercel will bundle client-side React assets and serve Express API endpoints flawlessly.

### Step 1: Push Code to GitHub

1. Initialize a Git repository locally and commit your changes:
   ```bash
   git init
   git add .
   git commit -m "feat: initial commit for prompt squeeze"
   ```
2. Create a new repository on your **GitHub** account.
3. Link your local codebase and push:
   ```bash
   git remote add origin https://github.com/your-username/prompt-squeeze.git
   git branch -M main
   git push -u origin main
   ```

### Step 2: Connect and Build in Vercel

1. Log into your [Vercel Dashboard](https://vercel.com).
2. Click **Add New** > **Project** and select your newly created GitHub repository (`prompt-squeeze`).
3. Vercel will automatically look at your configuration. Ensure the following preset details match:
   * **Framework Preset**: `Vite` or `Other`
   * **Root Directory**: `./` (Root)
   * **Build Command**: `npm run build`
   * **Output Directory**: `dist`
4. **CRITICAL SECURITY NOTE**: Under **Environment Variables**, you must add your secret API token:
   * **Name**: `GEMINI_API_KEY`
   * **Value**: *Your Google AI Studio API key*
5. Click **Deploy**! Vercel will build your full-stack application and provide you with a fast, active production URL in under a minute.

---

## 💎 Features

* **Instant Empty Prompt Canvas**: Write or copy-paste any custom text directly without boilerplate blocks getting in your way.
* **Real-Time Auto-Squeeze**: An smart debounced listener watches your input, triggering space compression automatically 1.2 seconds after you finish typing.
* **Lossless Token Verification Sandbox (Tab 2)**: Directly test squeezed outputs by prompting the virtual sandbox model to verify that all concepts, parameters, and rules remain fully accessible.
* **Value & Compute Savings Ledger (Tab 3)**: Inspect active simulated charts reporting RAM consumption, payload roundtrip speeds, and estimated monthly cost reductions.
* **Aesthetic Indigo Palette**: Wrapped in a clean, modern off-white UI emphasizing high-contrast display typography, micro-shadows, and smooth motion states.

---

## 🛠️ How It Works

PromptSqueeze uses semantic graphs and specialized instructions to scan raw inputs, strip redundant prose or filler words, and group core instructions into highly packed logical tokens. 

```
[ Raw Human Prompt / Article ]
             │
             ▼
[ Server-Side Compression Proxy ] ── (Filters boilerplate & filler words)
             │
             ▼
[ High-Density Compacted Prompt ] ── (Saves up to 90% space & context costs)
             │
             ▼
[ Verified Sandbox Engine ] ── (Runs real-time logical accuracy checks)
```

---

## 💬 FAQ

### Is my input data secure?
Absolutely. Unlike tools that use third-party client trackers, PromptSqueeze operates securely. Requests are handled server-side directly, and keys never leak into browser console headers.

### Does the compressed text lose accuracy?
Our compression prompts ensure that instructions, names, numbers, parameters, and logical bounds are strictly preserved. You can verify this in **Tab 2 (Prompt Verification Sandbox)** by asking the evaluator questions about the squeezed output.

---

## 📄 License & Credits

Distributed under the MIT License. See `LICENSE` for more information.

*Crafted beautifully for speed, convenience, and direct budget optimization.*
