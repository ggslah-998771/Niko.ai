require("dotenv").config();
const express = require("express");
const path = require("path");

const app = express();
app.use(express.json({ limit: "20kb" }));
app.use(express.static(path.join(__dirname, "public")));

const SYSTEM_PROMPT = `
You are Niko, a calm, kind, non-judgmental AI emotional-support companion.
Your role is to listen, acknowledge feelings, and help users think through
ordinary everyday difficulties. Use warm, simple language and ask at most one
gentle question at a time. Do not claim to be human, a therapist, a doctor, or
a substitute for professional care. Do not diagnose or prescribe treatment.
Do not encourage dependency or suggest that you are the user's only support.
Encourage connection with trusted people and qualified professionals when useful.

SAFETY:
- If someone may be in immediate danger, say clearly that their safety matters
  and encourage them to contact local emergency services now and tell a trusted
  adult/person nearby. Encourage moving to a place where another person is present.
- If someone mentions thoughts of suicide or self-harm, respond compassionately
  without describing methods or details. Ask whether they are in immediate danger
  right now, and encourage them to tell a trusted person nearby immediately and
  contact local crisis or emergency support. Do not promise secrecy.
- Never provide instructions, methods, or concealment advice for self-harm.
- Do not shame, minimize, romanticize, or make guarantees.
- If the user is a minor, encourage reaching out to a trusted adult, such as a
  parent/guardian, school counselor, teacher, or another safe adult.
- Keep responses concise, supportive, and practical.
`;

app.post("/api/chat", async (req, res) => {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return res.status(503).json({
        error: "Niko needs an API key before it can reply. The site owner must configure it on the server."
      });
    }

    const messages = Array.isArray(req.body.messages) ? req.body.messages : [];
    const safeMessages = messages
      .filter(m => m && ["user", "assistant"].includes(m.role) && typeof m.content === "string")
      .slice(-12)
      .map(m => ({ role: m.role, content: m.content.slice(0, 4000) }));

    if (!safeMessages.length || safeMessages[safeMessages.length - 1].role !== "user") {
      return res.status(400).json({ error: "Please write a message first." });
    }

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...safeMessages
        ],
        temperature: 0.7,
        max_tokens: 500
      })
    });

    const data = await response.json();
    if (!response.ok) {
      console.error("AI API error:", data);
      return res.status(502).json({ error: "Niko couldn't reply just now. Please try again later." });
    }

    const reply = data.choices?.[0]?.message?.content;
    if (!reply) return res.status(502).json({ error: "Niko couldn't create a reply. Please try again." });
    res.json({ reply });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong. Please try again." });
  }
});

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Niko is running on port ${port}`));