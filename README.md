# 🐶 RepoGuide AI

> **Instant AI-powered onboarding for any GitHub repository**

[![Made with React](https://img.shields.io/badge/Made%20with-React-61DAFB?style=for-the-badge&logo=react)](https://reactjs.org/)
[![Powered by Groq](https://img.shields.io/badge/Powered%20by-Groq%20AI-F55036?style=for-the-badge)](https://groq.com/)
[![GitHub API](https://img.shields.io/badge/GitHub-API-181717?style=for-the-badge&logo=github)](https://docs.github.com/en/rest)
[![100% Free](https://img.shields.io/badge/Cost-100%25%20Free-22c55e?style=for-the-badge)]()

---

## 🚀 What is RepoGuide AI?

**RepoGuide AI** is an AI-powered tool that generates a complete developer onboarding guide for any GitHub repository — in seconds.

Just paste a GitHub repo URL and get an instant, structured guide that helps any developer understand, set up, and contribute to the project — without reading through hundreds of files manually.

Built for the **CodePup HackFest 2026** hackathon. 🏆

---

## ✨ Features

| Feature | Description |
|---|---|
| 📖 **Project Overview** | AI-generated summary of what the project does |
| ⚙️ **Setup & Installation** | Step-by-step setup guide based on the README |
| 🗂️ **Codebase Structure** | Explains folder layout and key files |
| 🚀 **How to Contribute** | Contribution guidelines, coding standards, PR process |
| ❓ **FAQ** | 5 common questions a new developer would ask |
| 🧩 **Tech Stack Detector** | Auto-detects all frameworks, libraries and tools |
| 📊 **Language Breakdown Chart** | Donut chart showing language percentages |
| 🧠 **Code Complexity Score** | AI rates the repo difficulty with category breakdowns |
| 📁 **File Tree Explorer** | Interactive expandable folder structure viewer |
| 🏗️ **Architecture Diagram** | AI-generated visual node diagram of the system |
| 🧙 **Installation Wizard** | Clickable step-by-step setup checklist with copy buttons |

---

## 🖥️ Demo

> Paste any GitHub URL → Get a full onboarding guide in under 10 seconds

**Try it with:**
- `https://github.com/facebook/react`
- `https://github.com/vercel/next.js`
- `https://github.com/microsoft/vscode`

---

## 🛠️ Tech Stack

- **Frontend:** React + Vite + Tailwind CSS
- **AI:** Groq API (Llama 3.3 70B) — 100% free
- **Data:** GitHub REST API
- **Charts:** Chart.js + react-chartjs-2
- **Diagrams:** Custom SVG with React

---

## ⚡ Getting Started

### Prerequisites
- Node.js 18+
- A free [Groq API key](https://console.groq.com/keys)
- A free [GitHub Personal Access Token](https://github.com/settings/tokens)

### Installation

```bash
# 1. Clone the repo
git clone https://github.com/kapilshastriwork-maker/repoguide-ai.git
cd repoguide-ai

# 2. Install dependencies
npm install

# 3. Create your .env file
cp .env.example .env
```

### Configure Environment Variables

Open `.env` and fill in your keys:

```env
VITE_GROQ_API_KEY=gsk_your_groq_key_here
VITE_GITHUB_TOKEN=ghp_your_github_token_here
```

### Run the App

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🔑 Getting API Keys (Both Free)

**Groq API Key:**
1. Go to [console.groq.com/keys](https://console.groq.com/keys)
2. Sign up (free, no credit card)
3. Create a new API key and copy it

**GitHub Personal Access Token:**
1. Go to GitHub → Settings → Developer Settings → Personal Access Tokens → Tokens (classic)
2. Click "Generate new token (classic)"
3. Check scopes: ✅ `repo` ✅ `read:user`
4. Generate and copy the token

---

## 📁 Project Structure

```
repoguide-ai/
├── src/
│   ├── components/
│   │   ├── ArchitectureDiagram.jsx   # SVG architecture visualizer
│   │   ├── ComplexityScore.jsx       # AI complexity gauge
│   │   ├── FileTree.jsx              # Interactive file explorer
│   │   ├── InstallationWizard.jsx    # Step-by-step setup UI
│   │   └── LanguageChart.jsx         # Donut chart for languages
│   ├── services/
│   │   ├── github.js                 # GitHub REST API calls
│   │   └── groq.js                   # Groq AI API integration
│   ├── App.jsx                       # Main app component
│   └── main.jsx                      # Entry point
├── .env.example                      # Environment variable template
├── index.html
└── package.json
```

---

## 🔒 Security Note

This project uses environment variables to store API keys. The `.env` file is listed in `.gitignore` and will **never** be committed to the repository.

Never share your API keys publicly.

---

## 🙌 Built By

**Kapil Shastri** — Built in under 3 hours for CodePup HackFest 2026

---

## 📄 License

MIT License — free to use, modify and distribute.

---

<div align="center">
  <strong>⚡ Powered by Groq AI &nbsp;|&nbsp; 🔗 GitHub API &nbsp;|&nbsp; 🆓 100% Free</strong>
</div>