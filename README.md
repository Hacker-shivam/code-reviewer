# 🧠 Code Reviewer — AI‑Powered Code Review Tool

An interactive full‑stack application that allows users to paste code and receive concise, structured AI code reviews — covering errors, suggestions, optimization, and refactoring.

The project consists of:
- **Frontend:** React app with a live code editor
- **Backend:** Node.js + Express API that uses an AI model to generate code reviews

---

## 🚀 Features

✅ Real‑time code review  
✅ Syntax highlighting using Prism  
✅ AI analysis covering:
- Bug detection
- Performance & readability insights
- Refactoring recommendations
- Best practices and suggestions  
✅ Minimal, clean UI  
✅ Simple REST API

---

## 📁 Project Structure

codereviewer/
├── backend/
│ ├── src/
│ │ ├── controllers/
│ │ │ └── ai.controller.js
│ │ ├── services/
│ │ │ └── ai.service.js
│ │ ├── routes/
│ │ │ └── ai.routes.js
│ │ └── app.js
│ ├── .env ← local only (not pushed)
│ ├── package.json
├── frontend/
│ ├── src/
│ │ ├── App.jsx
│ │ └── main.jsx
│ ├── package.json
├── .gitignore
└── README.md

---

## 🛠 Tech Stack

- **Frontend:** React, Vite, Prism.js, Axios  
- **Backend:** Node.js, Express  
- **AI Model:** Groq LLM via `groq-sdk`  
- **Styling:** Vanilla CSS

---

## 📦 Setup & Installation

Clone the repo:

```bash
git clone https://github.com/Hacker-shivam/code-reviewer.git
cd code-reviewer


