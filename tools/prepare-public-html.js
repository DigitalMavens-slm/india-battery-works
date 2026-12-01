/* Creates a clean deploy folder containing only files needed by public_html.
   Run: node tools/prepare-public-html.js
   Output: E:\ibw-site\public_html                                   */
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const out = path.join(root, 'public_html');

if (fs.existsSync(out)) {
  fs.rmSync(out, { recursive: true, force: true });
}
fs.mkdirSync(out, { recursive: true });

const pages = [
  'index.html', 'about.html', 'products.html', 'services.html',
  'brands.html', 'gallery.html', 'contact.html'
];
for (const file of pages) {
  fs.copyFileSync(path.join(root, file), path.join(out, file));
}

const assetsSrc = path.join(root, 'assets');
const assetsDest = path.join(out, 'assets');
fs.mkdirSync(path.join(assetsDest, 'css'), { recursive: true });
fs.mkdirSync(path.join(assetsDest, 'js'), { recursive: true });

for (const file of fs.readdirSync(path.join(assetsSrc, 'css'))) {
  fs.copyFileSync(path.join(assetsSrc, 'css', file), path.join(assetsDest, 'css', file));
}
for (const file of fs.readdirSync(path.join(assetsSrc, 'js'))) {
  fs.copyFileSync(path.join(assetsSrc, 'js', file), path.join(assetsDest, 'js', file));
}

// Copy every image actually referenced by the live HTML/CSS.
const html = pages.map(f => fs.readFileSync(path.join(root, f), 'utf8')).join('\n');
const css = fs.readFileSync(path.join(assetsSrc, 'css', 'style.css'), 'utf8');
const refs = new Set();

for (const source of [html, css]) {
  const matches = source.matchAll(/(?:src=["']|url\(['"]?)([^"')]+\.(?:svg|png|jpg|jpeg|webp))/gi);
  for (const match of matches) {
    let ref = match[1].replace(/^\.\.\//, '');
    if (ref.startsWith('img/')) ref = 'assets/' + ref;
    refs.add(ref);
  }
}

let count = 0;
for (const ref of refs) {
  const src = path.join(root, ref);
  if (!fs.existsSync(src)) {
    console.error(`MISSING ${ref}`);
    continue;
  }
  const dest = path.join(out, ref);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
  count++;
}

console.log(`Created ${out}`);
console.log(`Copied ${pages.length} pages, CSS/JS, and ${count} images.`);
