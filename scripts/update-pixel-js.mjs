import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dir = path.resolve(__dirname, '..', 'public', 'pixel', 'assets');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.js'));

for (const f of files) {
  const fp = path.join(dir, f);
  let content = fs.readFileSync(fp, 'utf-8');
  const original = content;

  // replace .png" with .webp"
  content = content.replace(/\.png"/g, '.webp"');
  // replace .png' with .webp'
  content = content.replace(/\.png'/g, ".webp'");

  if (content !== original) {
    fs.writeFileSync(fp, content, 'utf-8');
    console.log('Updated:', f);
  }
}
console.log('Done - pixel JS paths updated');
