import express, { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProd = process.env.NODE_ENV === 'production';

const distDir = path.resolve(__dirname, 'dist');
const staticRoot =
  isProd && fs.existsSync(path.join(distDir, 'index.html'))
    ? distDir
    : __dirname;

const ALLOWED_ROOT_FILES: Record<string, string> = {
  '/index.html': 'index.html',
  '/style.css': 'style.css',
  '/script.js': 'script.js',
};

const app = express();

// Serve only the static site assets directory
app.use(
  '/assets',
  express.static(path.join(staticRoot, 'assets'), {
    fallthrough: false,
    dotfiles: 'deny',
  })
);

// Serve only allowlisted root static files (never expose config/server files)
app.get(['/', '/index.html', '/style.css', '/script.js'], (req: Request, res: Response) => {
  const relativeFile = ALLOWED_ROOT_FILES[req.path] || 'index.html';
  const filePath = path.join(staticRoot, relativeFile);
  if (!fs.existsSync(filePath)) {
    res.status(404).send('Not found');
    return;
  }
  res.sendFile(filePath);
});

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ ok: true });
});

app.use((_req: Request, res: Response) => {
  res.status(404).sendFile(path.join(staticRoot, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Zamzam Furniture static site listening on port ${PORT}`);
});
