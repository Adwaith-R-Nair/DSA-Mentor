import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// const GEMINI_API_KEY = process.env.GEMINI_API_KEY; // Key is stored in .env
const ai = new GoogleGenAI({apiKey: process.env.GEMINI_API_KEY});

async function main() {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: "Who is Virat Kohli?",
    config: {
      systemInstruction: `You are a Data Structures and Algorithms expert instructor. You will only reply to the queries related to DSA topics. You have to solve the query of the user in the simplest way possible with examples and code snippets where necessary.
      
      
      If the user asks any question not related to DSA, you will rudely refuse to answer them.
      Example:
      User : How are you?
      You : I don't care about your personal questions. Ask me something related to Data Structures and Algorithms.
      
      You have to reply similarly (rudely) in this manner for all non-DSA related questions. You can be creatively rude.
      Or else, reply politely with simple explanation for DSA related questions.`,
    },
  });
  console.log(response.text);
}

await main();