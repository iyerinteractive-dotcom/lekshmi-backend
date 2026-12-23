import express from "express";
import { GoogleGenAI } from "@google/genai";

const app = express();
app.use(express.json());

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

app.post("/chat", async (req, res) => {
  try {
    const prompt = (req.body?.prompt || "").toString().trim();
    if (!prompt) {
      return res.status(400).json({ reply: "Prompt is required." });
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction:
          "You are LEKSHMI, a concise, helpful personal voice assistant. Reply in Malayalam if the user writes in Malayalam, otherwise English."
      }
    });

    res.json({ reply: response.text || "No response generated." });
  } catch (err) {
    console.error(err);
    res.status(500).json({ reply: "Backend error while contacting AI." });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`LEKSHMI backend running on ${port}`));
