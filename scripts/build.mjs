import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import * as esbuild from 'esbuild-wasm';

const rootDir = path.resolve(import.meta.dirname, '..');
const distDir = path.join(rootDir, 'dist');
const templateHtml = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');

async function buildBundle() {
  fs.mkdirSync(distDir, { recursive: true });
  const result = await esbuild.build({
    entryPoints: [path.join(rootDir, 'src', 'main.tsx')],
    bundle: true,
    minify: true,
    sourcemap: false,
    format: 'esm',
    target: ['es2020'],
    jsx: 'automatic',
    outdir: distDir,
    entryNames: 'assets/app',
    assetNames: 'assets/[name]',
    define: {
      'process.env.NODE_ENV': '"production"'
    },
    write: false
  });

  let jsCode = '';
  let cssCode = '';
  for (const out of result.outputFiles) {
    fs.mkdirSync(path.dirname(out.path), { recursive: true });
    fs.writeFileSync(out.path, out.contents);
    if (out.path.endsWith('.js')) jsCode = Buffer.from(out.contents).toString('utf8');
    if (out.path.endsWith('.css')) cssCode = Buffer.from(out.contents).toString('utf8');
  }

  // Standard multi-file dist/index.html (served via HTTP)
  const servedHtml = templateHtml.replace(
    '<script type="module" src="/src/main.tsx"></script>',
    () => `<link rel="stylesheet" href="./assets/app.css" />\n    <script type="module" src="./assets/app.js"></script>`
  );
  fs.writeFileSync(path.join(distDir, 'index.html'), servedHtml, 'utf8');

  // Self-contained standalone HTML (works directly via file:// in Chrome/Edge)
  const safeInlineJs = jsCode.replace(/<\/script>/gi, '<\\/script>');
  const standaloneHtml = templateHtml.replace(
    '<script type="module" src="/src/main.tsx"></script>',
    () => `<style>${cssCode}</style>\n    <script type="module">${safeInlineJs}</script>`
  );
  fs.writeFileSync(path.join(distDir, '24it402-study-portal-standalone.html'), standaloneHtml, 'utf8');

  console.log('Built dist/index.html and dist/24it402-study-portal-standalone.html cleanly.');
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml'
};

function startServer(watchSrc = false) {
  const port = Number(process.env.PORT || 5173);
  if (watchSrc) {
    let timer = null;
    fs.watch(path.join(rootDir, 'src'), { recursive: true }, () => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        buildBundle().catch(err => console.error('Rebuild failed:', err));
      }, 150);
    });
  }

  const server = http.createServer((req, res) => {
    const cleanUrl = (req.url || '/').split('?')[0];
    const rel = cleanUrl === '/' ? 'index.html' : cleanUrl.replace(/^\/+/, '');
    let filePath = path.join(distDir, rel);
    if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      filePath = path.join(distDir, 'index.html');
    }
    const ext = path.extname(filePath);
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    fs.createReadStream(filePath).pipe(res);
  });

  server.listen(port, '127.0.0.1', () => {
    console.log(`24IT402 Study Portal serving at http://localhost:${port}`);
  });
}

const args = new Set(process.argv.slice(2));
if (args.has('--serve-only')) {
  if (!fs.existsSync(path.join(distDir, 'index.html'))) await buildBundle();
  startServer(false);
} else {
  await buildBundle();
  if (args.has('--serve')) {
    startServer(true);
  }
}
