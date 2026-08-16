import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API endpoint for Lyria Music Generation
  app.post('/api/generate-music', async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
        res.status(400).json({
          error: 'GEMINI_API_KEY environment variable is missing or unconfigured.',
          message: 'To generate custom AI music using Lyria, please add your GEMINI_API_KEY in Settings.',
        });
        return;
      }

      const { prompt, model = 'lyria-3-clip-preview' } = req.body;
      const musicPrompt = prompt || 'Create a luxury bakery background instrumental for "The Pastry House". Soft warm piano, gentle acoustic guitar, subtle cafe jazz, soft brushed percussion, warm upright bass, light dreamy ambient texture, occasional delicate glockenspiel accents. Elegant, warm, cozy, dreamy, romantic, minimal, sophisticated, calm afternoon in a Seoul boutique cake cafe. 76 BPM, smooth seamless loop, no vocals.';

      const ai = new GoogleGenAI({ apiKey });

      const responseStream = await ai.models.generateContentStream({
        model: model, // lyria-3-clip-preview or lyria-3-pro-preview
        contents: musicPrompt,
      });

      let audioBase64 = '';
      let lyrics = '';
      let mimeType = 'audio/wav';

      for await (const chunk of responseStream) {
        const parts = chunk.candidates?.[0]?.content?.parts;
        if (!parts) continue;

        for (const part of parts) {
          if (part.inlineData?.data) {
            if (!audioBase64 && part.inlineData.mimeType) {
              mimeType = part.inlineData.mimeType;
            }
            audioBase64 += part.inlineData.data;
          }
          if (part.text && !lyrics) {
            lyrics = part.text;
          }
        }
      }

      if (!audioBase64) {
        res.status(500).json({ error: 'No audio data was received from Lyria model stream.' });
        return;
      }

      res.json({
        audioBase64,
        mimeType,
        prompt: musicPrompt,
        title: prompt ? `AI Vibe: ${prompt.slice(0, 30)}...` : 'Seoul Boutique Bakery Instrumental',
      });
    } catch (err: any) {
      console.error('Error generating Lyria music:', err);
      res.status(500).json({
        error: 'Failed to generate music track.',
        details: err?.message || String(err),
      });
    }
  });

  // Vite Middleware in Development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
