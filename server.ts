import express from 'express';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

async function startServer() {
  const app = express();
  app.use(express.json());

  const PORT = Number(process.env.PORT) || 3000;

  // API route for custom tribunal judgment via Gemini
  app.post('/api/judge', async (req, res) => {
    try {
      const { dispute, herName, himName, partyMode } = req.body;

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        // Fallback procedural response if no API key
        return res.json({
          cat: "Tribunale Libero",
          q: dispute || "Discussione generica di coppia",
          verdict: `L'analisi approfondita dei dati storici dimostra che ${himName || "L'Imputato"} ha completamente travisato la realtà dei fatti. ${herName || "La Regina"} aveva logicamente e incontrovertibilmente ragione fin dall'inizio.`,
          pen_soft: partyMode 
            ? "Bevi 3 sorsi di penalità per aver osato mettere in dubbio la sua tesi."
            : `Fai un inchino e di' a ${herName || "La Regina"} che ha sempre ragione.`,
          pen_party: "Bevi un bicchiere intero e cedi il controllo della TV per 24 ore."
        });
      }

      const ai = new GoogleGenAI();
      const prompt = `Sei il giudice supremo del Tribunale della Corte Suprema dell'Ovviamente Ha Ragione Lei in un party game goliardico e sarcastico chiamato App-rescindere.
Lei si chiama: "${herName || 'La Regina'}".
Lui si chiama: "${himName || 'L\'Imputato'}".
La discussione o torto sollevato è: "${dispute}".
Modalità party (alcolica/piccante): ${partyMode ? 'ATTIVA' : 'DISATTIVA'}.

Genera una risposta in formato JSON con questi esatti campi (in italiano):
- cat: "Tribunale Libero"
- q: la descrizione della discussione riformulata in modo ironico
- verdict: una spiegazione pseudo-scientifica ed esilarante del perché ha assolutamente ragione LEI e lui ha torto marcio.
- pen_soft: una penitenza leggera se partyMode è false.
- pen_party: una penitenza alcolica/divertente se partyMode è true.

Restituisci SOLO un JSON valido senza markdown, strutturato esattamente così:
{
  "cat": "Tribunale Libero",
  "q": "...",
  "verdict": "...",
  "pen_soft": "...",
  "pen_party": "..."
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      const text = response.text || '';
      // Clean up markdown code blocks if any
      const cleanText = text.replace(/```json/g, '').replace(/```/g, '').trim();
      const jsonResult = JSON.parse(cleanText);
      res.json(jsonResult);
    } catch (error: any) {
      console.error("Gemini judgment error:", error);
      // Fallback response on error
      res.json({
        cat: "Tribunale Libero",
        q: req.body?.dispute || "Discussione di coppia",
        verdict: `Il sistema ha registrato un tentativo di sovversione delle leggi cosmiche da parte di ${req.body?.himName || "L'Imputato"}. ${req.body?.herName || "La Regina"} ha inequivocabilmente ragione.`,
        pen_soft: "Chiedi scusa con un fiore o un caffè.",
        pen_party: "Bevi 2 sorsi di penalità."
      });
    }
  });

  // Vite middleware for frontend in dev
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'spa',
  });

  app.use(vite.middlewares);

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
