import dotenv from 'dotenv';
import express, { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProd = process.env.NODE_ENV === 'production';

// Dedicated v1beta client for Nano Banana 3 layered SVG generation
function createImageBetaClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    apiVersion: 'v1beta',
    httpOptions: {
      timeout: 300_000,
      headers: { 'User-Agent': 'aistudio-build' },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '8mb' }));

  // Lightweight status check (no secrets exposed)
  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  // Nano Banana 3 (gemini-nano-banana-3) Layered SVG endpoint (v1beta)
  app.post('/api/layers/generate', async (req: Request, res: Response) => {
    const rawPrompt = typeof req.body?.prompt === 'string' ? req.body.prompt.trim() : '';
    const aspectRatio =
      typeof req.body?.aspectRatio === 'string' &&
      ['1:1', '4:3', '3:4', '16:9'].includes(req.body.aspectRatio)
        ? req.body.aspectRatio
        : '1:1';

    if (!rawPrompt || rawPrompt.length < 3 || rawPrompt.length > 600) {
      res.status(400).json({
        error: 'Please enter a design prompt between 3 and 600 characters.',
      });
      return;
    }

    const imageBetaAi = createImageBetaClient();
    if (!imageBetaAi) {
      res.status(503).json({
        code: 'KEY_NOT_CONFIGURED',
        error:
          'No Gemini API key is configured for Nano Banana 3 on this server. Select a paid API key in Settings > Secrets, or continue using the built-in editable SVG templates.',
      });
      return;
    }

    try {
      const interaction = await imageBetaAi.interactions.create({
        model: 'gemini-nano-banana-3',
        input: rawPrompt,
        generation_config: {
          image_config: { task: 'svg_layering' },
          thinking_level: 'medium',
        },
        response_format: {
          type: 'image',
          aspect_ratio: aspectRatio as '1:1' | '4:3' | '3:4' | '16:9',
        },
        store: false,
      });

      let svgMarkup = '';
      let previewDataUrl = '';

      for (const step of interaction.steps ?? []) {
        if (step.type === 'model_output') {
          for (const block of step.content ?? []) {
            if (block.type === 'image' && block.data) {
              const mime = block.mime_type || '';
              if (mime.includes('svg')) {
                svgMarkup = Buffer.from(block.data, 'base64').toString('utf-8');
              } else if (!previewDataUrl && mime.startsWith('image/')) {
                previewDataUrl = `data:${mime};base64,${block.data}`;
              }
            }
          }
        }
      }

      if (!svgMarkup) {
        const outImg = interaction.output_image;
        if (outImg?.data && outImg.mime_type?.includes('svg')) {
          svgMarkup = Buffer.from(outImg.data, 'base64').toString('utf-8');
        }
      }

      if (!svgMarkup) {
        res.status(502).json({
          error:
            'Nano Banana 3 did not return an editable SVG layer block for this prompt. Try describing a clean vector emblem, plaque, or silhouette.',
        });
        return;
      }

      res.json({
        svg: svgMarkup,
        previewDataUrl: previewDataUrl || null,
      });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      const isQuotaOrKey =
        msg.includes('RESOURCE_EXHAUSTED') ||
        msg.includes('429') ||
        msg.includes('PERMISSION_DENIED') ||
        msg.includes('API_KEY_INVALID') ||
        msg.includes('403');
      res.status(isQuotaOrKey ? 403 : 500).json({
        code: isQuotaOrKey ? 'PAID_KEY_REQUIRED' : 'GENERATION_FAILED',
        error: isQuotaOrKey
          ? 'Nano Banana 3 requires a billing-enabled Gemini API key in Settings > Secrets. You can continue editing, reordering, restyling, and exporting the built-in layered templates below.'
          : msg || 'Failed to generate layered SVG.',
      });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      if (req.path.startsWith('/api/')) {
        res.status(404).json({ error: 'Not found' });
        return;
      }
      const indexHtml = path.join(distPath, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Zamzam Furniture server listening on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
