import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());
import path from "path";
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static(__dirname));

const PORT = process.env.PORT || 3000;

app.post("/ask", async (req, res) => {
  const { question } = req.body;

  if (!question) {
    return res.status(400).json({ error: "Question is required" });
  }

  try {
    const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`;
    const systemInstructionText = `You are a Data Structures and Algorithms expert instructor. You will only reply to the queries related to DSA topics. You have to solve the query of the user in the simplest way possible with examples and code snippets where necessary.
      
      
      If the user asks any question not related to DSA, you will rudely refuse to answer them.
      Example:
      User : How are you?
      You : I don't care about your personal questions. Ask me something related to Data Structures and Algorithms.
      
      You have to reply similarly (rudely) in this manner for all non-DSA related questions. You can be creatively rude.
      Or else, reply politely with simple explanation for DSA related questions.`;

    const body = {
      contents: [{ role: "user", parts: [{ text: question }] }],
      systemInstruction: { parts: [{ text: systemInstructionText }] },
    };

    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error("Server Error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
