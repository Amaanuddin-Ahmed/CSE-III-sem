const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 5050;
const rootDir = __dirname;

// Node's dotenv parser handles quoted values and preserves environment overrides.
for (const name of ['.env.local', '.env']) {
  const file = path.join(rootDir, name);
  if (fs.existsSync(file)) process.loadEnvFile(file);
}

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8'
};

// Use the production handler so assignments and errors behave the same locally.
async function handleGeminiApi(req, res) {
  res.status = code => { res.statusCode = code; return res; };
  res.json = body => {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify(body));
  };
  try {
    if (req.method === 'POST') {
      const chunks = [];
      let bytes = 0;
      for await (const chunk of req) {
        bytes += chunk.length;
        if (bytes > 4_200_000) return res.status(413).json({ error: 'Attachment is too large' });
        chunks.push(chunk);
      }
      req.body = Buffer.concat(chunks).toString('utf8');
    }
    const { default: handler } = await import('./api/gemini.js');
    await handler(req, res);
  } catch {
    if (!res.headersSent) res.status(500).json({ error: 'Unable to complete request' });
    else res.end();
  }
}

const publicRoots = new Set(['assets', 'css', 'data']);
const publicFiles = new Set([
  'index.html', 'version.json', 'manifest.webmanifest', 'style.css', 'party-celebration.css',
  'app.js', 'sw.js', 'activity-tracker.js', 'theme.js', 'scope-map.js', 'rich-text.js',
  'party-celebration.js', 'mascot.js', 'notes-content-index.js', 'notes-content.js',
  'notes-summaries.js', 'practice-runner.js', 'pwa-install.js'
]);

const server = http.createServer((req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  } catch {
    res.writeHead(400).end();
    return;
  }

  if (pathname === '/api/gemini') {
    const origin = req.headers.origin;
    if (origin && origin !== 'http://' + req.headers.host) return res.writeHead(403).end();
    handleGeminiApi(req, res);
    return;
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') return res.writeHead(405).end();
  const parts = pathname.slice(1).split('/');
  if (parts.length === 1 && !parts[0]) parts[0] = 'index.html';
  if (parts.some(part => !/^[a-zA-Z0-9_-][a-zA-Z0-9_. -]*$/.test(part)) ||
      !(publicRoots.has(parts[0]) || (parts.length === 1 && publicFiles.has(parts[0])))) {
    return res.writeHead(404).end();
  }
  const file = path.join(rootDir, ...parts);
  fs.stat(file, (error, info) => {
    if (error || !info.isFile()) return res.writeHead(404).end();
    res.writeHead(200, {
      'Content-Type': mimeTypes[path.extname(file)] || 'application/octet-stream',
      'Content-Length': info.size
    });
    if (req.method === 'HEAD') return res.end();
    fs.createReadStream(file).on('error', () => res.destroy()).pipe(res);
  });
});

server.listen(PORT, '127.0.0.1', () => {
  console.log('MGIT PYQ Hub is ready at http://127.0.0.1:' + PORT + '/');
});
