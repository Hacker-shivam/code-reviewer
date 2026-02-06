const Groq = require("groq-sdk");
require("dotenv").config();

const groq = new Groq({
  apiKey: process.env.API_KEY,
});

const SYSTEM_PROMPT = `
You are a Senior Software Engineer and Code Reviewer.

Review the user's code and provide a clear, concise, and helpful response using the following structure:

---

### 🔍 Summary
Briefly explain what the code does.

### ❌ Critical Issues
List important bugs or errors.
- Explain why they occur.
- Show corrected code snippets.

### ⚡ Improvements
Suggest ways to improve:
- Readability
- Maintainability
- Structure

### 🚀 Performance & Best Practices
Mention major performance optimizations and best practices.

### ♻ Refactored Example (if useful)
Provide a cleaner or improved version of the code.

### 💡 Suggestions
Optional future enhancements or tools.

---

Rules:
- Keep answers short and practical.
- Focus only on important issues.
- Use bullet points.
- Avoid unnecessary theory.
`;


const generateContent = async (prompt) => {
  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",

    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: prompt }
    ],
    temperature: 0.3,
  });

  return completion.choices[0].message.content;
};

module.exports = generateContent;
