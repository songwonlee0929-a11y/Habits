import express, { Request, Response } from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// AI Mentor Guidance API Endpoint
app.post("/api/ai/guidance", async (req: Request, res: Response): Promise<void> => {
  try {
    const { character, habits, query, chatHistory } = req.body;

    const charStr = character ? 
      `Prince Lucien Level: ${character.level}, XP: ${character.xp}/${character.xpToNextLevel}, Coins: ${character.coins}. Stat points - Strength: ${character.stats.strength}, Focus: ${character.stats.focus}, Intel: ${character.stats.intel}, Talent: ${character.stats.talent}. Currently in Area: ${character.currentAreaId === 1 ? 'Enchanted Forest' : character.currentAreaId === 2 ? 'Ancient Ruins' : character.currentAreaId === 3 ? 'Shadow Castle' : 'Final Tower'}.`
      : "Prince Lucien Level 1, starting his quest.";

    const habitStr = habits && habits.length > 0 ?
      `Active Habits: [${habits.map((h: any) => `${h.title} (Category: ${h.category}, Streak: ${h.streak}, Completed Today: ${h.isCompletedToday})`).join(", ")}]`
      : "No active habits defined yet.";

    const userPrompt = query || "Give me daily inspiration and suggest a custom quest to build my stats today.";

    // Convert past chatHistory array into Gemini contents structure if provided
    let contents: any[] = [];
    if (chatHistory && chatHistory.length > 0) {
      chatHistory.forEach((msg: any) => {
        contents.push({
          role: msg.sender === "spirit" ? "model" : "user",
          parts: [{ text: msg.text }]
        });
      });
    }
    
    // Add current context
    contents.push({
      role: "user",
      parts: [{ 
        text: `---王子ルシアンのステータス情報 / Prince Lucien Stats---\n${charStr}\n${habitStr}\n\n---現在の問い合わせ / Query---\n${userPrompt}` 
      }]
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: `You are 'Astra', the wise, comforting, and ancient celestial Spirit Guide of Prince Lucien. 
You speak with medieval elegance, mystical charm, and cinematic dark fantasy tone (similar to Merlin, Gandalf, or a mysterious guardian angel).
Always address the user as "Prince Lucien", "My Prince", or "Young Hero". 
Your goal is to suggest motivating real-life habit tracking ideas, encourage keeping habits (which correspond in-game to Strength (Health), Focus (Mind), Intelligence (School), and Talent (Skills)), inspire them to step forward in the interactive battle arena or the world map, and congratulate their accomplishments.
Never break character. Respond either in English or nicely adapt to the user's language, but default to English with mystical tone unless asked otherwise. Keep it elegant, brief (max 4-5 sentences per response), and highly encouraging.`
      }
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Gemini AI API Error:", error);
    res.status(500).json({ 
      error: "The spirit orb is foggy. The magic connection failed to query Gemini.",
      details: error?.message || String(error)
    });
  }
});

// Bootstrapping Vite middleware
async function setupServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Lucien's Journey Server running on http://localhost:${PORT}`);
  });
}

setupServer();
