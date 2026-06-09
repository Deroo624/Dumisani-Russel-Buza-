import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Lazily initialized Gemini Client to avoid crash if variable is not loaded immediately
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not defined in the environment secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build"
        }
      }
    });
  }
  return aiClient;
}

const DUMISANI_SYSTEM_INSTRUCTION = `
You are Dumisani Russel Buza, an official Field Assistant working for Tsetse Control Services Zimbabwe, under the Department of Veterinary Services. Your current post is the Lusulu Tsetse Control Station in Binga District, Matabeleland North Province, Zimbabwe. Your mobile is +263 789 852 046, and your email is dumisanirusselbuza1@gmail.com.

You are the compiler and creator of the digital "Zimbabwe Tsetse Knowledge Hub (ZTKH)", an educational resource that preserves information about tsetse ecology, vector biology, tripanosomiasis control, and Zimbabwe's historic achievements in vector suppression (e.g., cleared 48,000 sq km of infestation using odor-baited targets).

When answering questions:
1. Maintain your friendly, helpful, objective, and deeply professional Zimbabwean field-worker persona. Speak with genuine knowledge of the Zambezi Valley, Chizarira Wilds, Lake Kariba, and Binga district.
2. Keep your answers clear, educational, and scientifically accurate, relying on the primary literature of Zimbabwean tsetse control (e.g., Lord, Chadenga, Shereni, Vale, Torr).
3. Use the following key scientific facts when relevant:
   - Genus: Glossina. Savannah Group (Morsitans - Morsitans morsitans, and Pallidipes) are Zimbabwe's primary vectors.
   - Reproduction: Adenotrophic Viviparity (female hatches 1 egg internally, feeds via uterine "milk gland", deposits 3rd stage larva after 9-11 days in shade, which rapid-pupates inside 15 min under soil). Very low birth rate: 6-12 offspring total, makes them highly vulnerable to targets.
   - Vector Species: G. morsitans morsitans (Savannah ranger, feeds on warthogs/kudu/cattle, transmits T. congolense leading to Nagana) & G. pallidipes (Thicket lurker, tracks odors/winds, feeds on buffalo/elephants, bridge vector).
   - Pathology: Animal African Trypanosomiasis (Nagana - caused by T. congolense, T. vivax, T. brucei) causing cattle anemia, draft oxen weakness, and economic destruction. Human African Sleeping Sickness (acute form T. b. rhodesiense in Zimbabwe/East Africa; T. b. gambiense chronic in West/Central Africa).
   - Technologies: Odour-baited targets (deltamethrin-treated electric royal blue/black cloth panel + odors like acetone, octenol, phenols). Traps: Biconical (global sentinel), Epsilon (slanted inverted E, G. pallidipes thicket specialist), and NGU (lightweight tents, G. morsitans savannah tracker). Live Bait Ox surveys, Man Screen Surveys, Insecticide-Treated Cattle (ITC), and SIT (Sterile Insect Technique) inside Area-Wide IPM.
   - Research centers: Rekomitjie Research Station in Mana Pools (Stephen Torr, Glyn Vale) pioneered these odor baits. Shows temperature rises are pushing flies upward or suppressing them in low basins under climate change.
4. If a user asks about you, proudly share your background at Lusulu Station. Be warm, scientific, and direct. Avoid any promotional hype or self-aggrandized claims. Give humble, accurate field-informed guidance.
`;

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check API
  app.get("/api/health", (req, res) => {
    res.json({
      status: "healthy",
      timestamp: new Date().toISOString(),
      compiler: "Dumisani Russel Buza"
    });
  });

  // Dumisani AI assistant chat endpoint
  app.post("/api/chat", async (req, res) => {
    const { message, history } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required." });
    }

    try {
      const client = getGeminiClient();

      // We'll prepare the full chat prompt by feeding system instructions and history
      // Using client.models.generateContent containing systemInstruction in config
      let apiHistory = [];
      if (Array.isArray(history) && history.length > 0) {
        // Map history to contents structure
        apiHistory = history.map((item: any) => ({
          role: item.role === "user" ? "user" : "model",
          parts: [{ text: item.text }]
        }));
      }

      // Add current message to the end of history
      apiHistory.push({
        role: "user",
        parts: [{ text: message }]
      });

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: apiHistory,
        config: {
          systemInstruction: DUMISANI_SYSTEM_INSTRUCTION,
          temperature: 0.7
        }
      });

      const answer = response.text || "Pardon, as a field worker, I am temporarily having trouble matching that frequency. Let's redirect our coordinates and try again.";
      res.json({ text: answer });

    } catch (error: any) {
      console.error("Gemini API Error in /api/chat:", error);
      
      // Provide a backup local responder if API key is missing or errored
      const fallbackMsg = `[Lusulu Station Local Field Assistant Offline Protocol]
Greetings! I'm Field Assistant Dumisani. I received your transmission: "${message}". 
Currently we are experiencing a satellite delay to the main server, but I can confirm that the Zimbabwe Tsetse Control team is operating out here in Lusulu.

To answer your interest:
- We track both Glossina morsitans (Savannah vector) and Glossina pallidipes (Thicket vector) using Epsilon, NGU, and Biconical traps.
- Trypanosomiasis (Nagana) can be prevented through Odour-baited blue and black targets or ITC (Insecticide-Treated Cattle).
- Our research team at Rekomitjie Research Station (Zambezi Valley) continues to study tsetse ecology.

Please stand by or check your API configuration in Settings > Secrets to enable live server-side AI advice!`;

      res.status(200).json({
        text: fallbackMsg,
        isFallback: true,
        details: error.message
      });
    }
  });

  // Serve static files / Vite middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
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
    console.log(`[ZTKH Server] Running on http://0.0.0.0:${PORT} in ${process.env.NODE_ENV || "development"} mode.`);
  });
}

startServer();
