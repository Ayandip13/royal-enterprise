import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '../dist');
const indexHtml = path.join(distDir, 'index.html');

const spaRoutes = [
  'events',
  'event-management',
  'catering',
  'weddings',
  'wedding-planner',
  'gallery',
  'about',
  'contact',
];

if (fs.existsSync(indexHtml)) {
  const html = fs.readFileSync(indexHtml, 'utf-8');
  for (const route of spaRoutes) {
    const routeDir = path.join(distDir, route);
    fs.mkdirSync(routeDir, { recursive: true });
    fs.writeFileSync(path.join(routeDir, 'index.html'), html, 'utf-8');
  }
  fs.writeFileSync(path.join(distDir, '404.html'), html, 'utf-8');
  console.log(`Generated SPA route fallbacks for: ${spaRoutes.join(', ')}`);
}

