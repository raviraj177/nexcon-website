import fs from 'node:fs';
import path from 'node:path';

// Finds a photo dropped into public/images/<folder>/ at build time.
// photo('about', 'founder') returns '/images/about/founder.jpg' (or .jpeg/.png/.webp)
// when the file exists, otherwise null, and the page shows an empty placeholder.
const exts = ['jpg', 'jpeg', 'png', 'webp', 'JPG', 'JPEG', 'PNG', 'WEBP'];
export function photo(folder, name) {
  for (const ext of exts) {
    if (fs.existsSync(path.join(process.cwd(), 'public', 'images', folder, `${name}.${ext}`))) return `/images/${folder}/${name}.${ext}`;
  }
  return null;
}
