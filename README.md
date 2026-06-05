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
  <img src="https://img.shields.io/badge/release-v1.0.0-orange?style=flat-square" alt="Release Version" />
  <img src="https://img.shields.io/badge/license-MIT-blue?style=flat-square" alt="License MIT" />
</p>

**PromptSqueeze** is a web-based, smart prompt compressor. It helps users instantly squeeze long articles, developer transcripts, system guidelines, massive rulesets, or heavy files by up to 90% while keeping every single rule, variable, and parameter completely intact. The clean, server-side design ensures zero client-side API key leaks or telemetry bloat.

To use the tool, visitors simply paste their text, select their target compression level, copy the optimized output, and feed it into ChatGPT, Gemini, or Claude. Simple, serverless, and fast.

*Supported target models include: ChatGPT (GPT-4o, o1), Claude 3.5 Sonnet, Google Gemini Pro, DeepSeek, and custom developer instructions.*

---

<p align="center">
  <a href="#💎-features">Features</a> ·
  <a href="#🛠️-how-it-works">How It Works</a> ·
  <a href="#💬-faq">FAQ</a> ·
  <a href="#🚀-developer-self-hosting-setup">Self-Hosting / Developers</a>
</p>

---

## 💎 Features

* **Zero-Boilerplate Prompt Canvas**: Paste any raw text, logs, transcripts, or notes without any pre-loaded structures blocking your input.
* **Real-Time Auto-Squeeze**: An optional typing-delay active listener watches your input, triggering space compression automatically 1.2 seconds after you pause typing.
* **Lossless Prompt Verification Sandbox (Tab 2)**: Instantly test outputs by questioning the companion AI to verify that the squeezed text retains 100% of the original logic.
* **Monthly Savings Ledger & Calculator (Tab 3)**: Live analytics tracking reduction ratios, estimation of compressed speedups, and simulated monthly API savings.
* **Aesthetic Indigo Palette**: A sleek, minimal layout featuring high-contrast typography, delicate micro-shadows, and smooth transitions.

---

## 🛠️ How It Works

PromptSqueeze scans raw inputs, strips out filler phrasing, and packs critical instructions into highly condensed token expressions based on core key parameters.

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

### Does using this tool cost anything?
No! It is fully open-source and free to use.

### Does the compressed text lose key details?
The compression instructions ensure that custom names, variables, figures, and rules are preserved. You can verify accuracy in **Tab 2 (Prompt Verification Sandbox)** by quizzing the AI with questions about your text.

### Is my input data secure?
Yes, all communication passes through direct node proxies, meaning your data is never logged, sold, or shared.

---

## 🚀 Developer Self-Hosting Setup

*Note: Visitors using this website **do not need** to execute any of these steps. This section is strictly for developers who want to clone, modify, or host their own instance of PromptSqueeze.*

### Local Setup
Run standard Node commands in your terminal to boot up the front-end client rendering and typescript server-side API engine simultaneously:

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
Navigate directly to **`http://localhost:3000`** in your browser.

### Connected GitHub & Vercel Deploy
This project is pre-configured to build flawlessly on **Vercel** serverless environments with zero extra modifications:

1. Create a repository on your **GitHub** account.
2. Initialize and push your project to GitHub:
   ```bash
   git init && git add . && git commit -m "feat: initial release"
   git branch -M main
   git remote add origin https://github.com/your-username/your-repo-name.git
   git push -u origin main
   ```
3. Connect your GitHub repository to **Vercel** as a new project.
4. Add `GEMINI_API_KEY` under your environment variables, and hit **Deploy**.

---

## 📄 License & Credits

Distributed under the MIT License. See `LICENSE` for more details.

*Crafted beautifully for speed, convenience, and direct budget optimization.*
