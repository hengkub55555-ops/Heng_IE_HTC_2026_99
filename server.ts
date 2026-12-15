import 'dotenv/config';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction =
  process.env.NODE_ENV === 'production' ||
  process.env.npm_lifecycle_event === 'start';

const TARGET_LANGUAGE_NAMES: Record<string, string> = {
  th: 'Thai (ภาษาไทย)',
  zh: 'Simplified Chinese (简体中文)',
  en: 'English',
};

interface FieldEntry {
  key: string;
  value: string;
}

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '2mb' }));

  app.post('/api/translate', async (req, res) => {
    try {
      if (!process.env.GEMINI_API_KEY) {
        res.status(500).json({
          error: 'GEMINI_API_KEY is not configured on the server.',
        });
        return;
      }

      const body = req.body as {
        targetLang?: string;
        fields?: Record<string, unknown>;
      };

      const targetLang = body?.targetLang;
      const fields = body?.fields;

      if (!targetLang || !TARGET_LANGUAGE_NAMES[targetLang]) {
        res.status(400).json({
          error: 'Invalid targetLang. Expected "th", "zh", or "en".',
        });
        return;
      }

      if (!fields || typeof fields !== 'object') {
        res.status(400).json({
          error: 'Missing fields object to translate.',
        });
        return;
      }

      const entries: FieldEntry[] = Object.entries(fields)
        .filter(([, val]) => typeof val === 'string' && val.trim().length > 0)
        .map(([key, val]) => ({ key, value: String(val) }));

      if (entries.length === 0) {
        res.json({ translations: {} });
        return;
      }

      const targetDesc = TARGET_LANGUAGE_NAMES[targetLang];
      const prompt = [
        `Translate the following industrial engineering (6S Kaizen / Haier Thailand factory) report fields into ${targetDesc}.`,
        'Rules:',
        '1. Return accurate, natural industrial engineering terminology in the target language.',
        '2. Preserve all exact numbers, dimensions, angles, percentages, line/station codes (e.g., Line A, ST-04, ST-01, ST-06, PU Foam, Haier), units (s, m, cm, mm, sqm, ตร.ม., N·m, kg, °, UPH, PPM), line breaks (\\n), arrows (→), and bullet points (•).',
        '3. Keep standard IE abbreviations recognizable where appropriate (e.g., 6S, FIFO, Poka-Yoke, ECRS, Kanban, Shadow Board, Cycle Time, Min-Max, SOP).',
        '4. If a field is already written in the target language, polish it cleanly or keep it unchanged without adding extra commentary.',
        '5. Return every input key unchanged with its translated value.',
        '',
        JSON.stringify(entries, null, 2),
      ].join('\n');

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              items: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    key: { type: Type.STRING },
                    value: { type: Type.STRING },
                  },
                  required: ['key', 'value'],
                },
              },
            },
            required: ['items'],
          },
        },
      });

      const rawText = (response.text ?? '').trim();
      if (!rawText) {
        res.status(502).json({ error: 'Empty translation response from AI service.' });
        return;
      }

      const parsed = JSON.parse(rawText) as { items?: FieldEntry[] };
      const translatedMap: Record<string, string> = {};
      if (Array.isArray(parsed.items)) {
        for (const item of parsed.items) {
          if (item && typeof item.key === 'string' && typeof item.value === 'string') {
            translatedMap[item.key] = item.value;
          }
        }
      }

      res.json({ translations: translatedMap });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Failed to translate report content.';
      console.error('Translation API error:', message);
      res.status(500).json({ error: message });
    }
  });

  if (isProduction) {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req, res) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

void startServer();
