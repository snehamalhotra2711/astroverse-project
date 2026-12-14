
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

app.get("/", (req, res) => {
  res.send("AstroVerse AI backend is running!");
});

app.post("/api/birthchart-ai", async (req, res) => {
  try {
    const { profile, question } = req.body;

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        error: "API key missing. Add GEMINI_API_KEY to server/.env",
      });
    }

    if (
      !profile?.name ||
      !profile?.date ||
      !profile?.time ||
      !profile?.place ||
      !question?.trim()
    ) {
      return res.status(400).json({
        error: "Please provide all birth details and a question.",
      });
    }

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
    });

    const prompt = `
You are AstroVerse, a friendly astrology assistant.
Answer the user's question in clear, simple language.
Treat astrology as reflection and entertainment, not certainty.
Do not invent exact planetary placements.

Birth details:
Name: ${profile.name}
Date of birth: ${profile.date}
Time of birth: ${profile.time}
Birth city: ${profile.place}

Question: ${question}
`;

    const result = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    res.json({
      answer: result.text || "No answer was generated.",
    });
  } catch (error) {
    console.error("AI request error:", error);

    res.status(500).json({
      error: "AI request failed. Check the server terminal and API key.",
    });
  }
});

app.listen(5000, () => {
  console.log("AstroVerse AI backend running at http://localhost:5000");
});
