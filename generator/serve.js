// Serves dist/ on this computer so the site can be checked before a push.
// Not part of the live site. Run `npm run preview`, which builds first.

const fs = require('fs');
const http = require('http');
const path = require('path');

const DIST = path.join(__dirname, '..', 'dist');
const PORT = Number(process.env.PORT) || 4173;
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
};

http.createServer((req, res) => {
  const notFound = () => res.writeHead(404, { 'Content-Type': 'text/plain' }).end('Not found');
  let file;
  try {
    file = path.join(DIST, decodeURIComponent(req.url.split('?')[0]));
  } catch {
    return notFound();
  }
  if (file !== DIST && !file.startsWith(DIST + path.sep)) return notFound();
  if (file.endsWith(path.sep)) file = path.join(file, 'index.html');
  // Read whole files rather than streaming: an open handle on dist/ makes
  // the next build fail on Windows.
  fs.readFile(file, (err, body) => {
    if (err) return notFound();
    res.writeHead(200, {
      'Content-Type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream',
      'Cache-Control': 'no-store',
    });
    res.end(body);
  });
}).listen(PORT, '127.0.0.1', () => console.log(`Preview -> http://localhost:${PORT}`));
