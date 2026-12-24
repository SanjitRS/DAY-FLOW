import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const UPLOADS_DIR = path.join(__dirname, 'uploads');
const PORT = Number(process.env.PORT || 4000);

// Read-only Events API serving ONLY the user-provided photos.
// No dates, venues, stats, descriptions, highlights, or winners are invented.
const EVENTS = [
  {
    id: 'odoo-nmit',
    title: 'ODOO × NMIT',
    category: 'Hackathon',
    date: '',
    venue: '',
    organiser: 'DataWiz × Odoo',
    description: '',
    highlights: [],
    winners: [],
    featured: true,
    photos: [
      {
        url: '/uploads/odoo-crowd.jpg',
        alt: 'Full auditorium crowd at ODOO × NMIT',
      },
      {
        url: '/uploads/odoo-build.jpg',
        alt: 'Teams coding together on laptops during the build',
      },
      {
        url: '/uploads/odoo-mentor.jpg',
        alt: 'Odoo mentor reviewing work beside a team of builders',
      },
      {
        url: '/uploads/odoo-crew.jpg',
        alt: 'The DataWiz and Odoo organising crew smiling together',
      },
    ],
  },
  {
    id: 'wizalyse',
    title: 'Wizalyse',
    category: '',
    date: '',
    venue: '',
    organiser: 'DataWiz',
    description: '',
    highlights: [],
    winners: [],
    featured: true,
    photos: [],
  },
];

const MIME = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
};

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const reqUrl = new URL(req.url || '/', `http://localhost:${PORT}`);
  const pathname = decodeURIComponent(reqUrl.pathname);

  if (req.method === 'GET' && pathname === '/api/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ ok: true }));
    return;
  }

  if (req.method === 'GET' && pathname === '/api/events') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(EVENTS));
    return;
  }

  const eventMatch = /^\/api\/events\/([^/]+)$/.exec(pathname);
  if (req.method === 'GET' && eventMatch) {
    const id = eventMatch[1];
    const found = EVENTS.find((ev) => String(ev.id) === id);
    if (!found) {
      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Event not found' }));
      return;
    }
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(found));
    return;
  }

  if (req.method === 'GET' && pathname.startsWith('/uploads/')) {
    const safeName = path.basename(pathname);
    const filePath = path.join(UPLOADS_DIR, safeName);
    if (!filePath.startsWith(UPLOADS_DIR) || !fs.existsSync(filePath)) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('Not found');
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    fs.createReadStream(filePath).pipe(res);
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Not found' }));
});

server.listen(PORT, () => {
  console.log(`DataWiz Events API running on http://localhost:${PORT}`);
});
