/* Checks that every local image referenced by the source pages and CSS exists.
   Run: node tools/verify-source-images.js                                   */
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const pages = [
  'index.html', 'about.html', 'products.html', 'services.html',
  'brands.html', 'gallery.html', 'contact.html'
];
const css = fs.readFileSync(path.join(root, 'assets/css/style.css'), 'utf8');
const sources = pages.map(f => fs.readFileSync(path.join(root, f), 'utf8')).concat(css);

const refs = new Set();
let broken = 0;
for (const source of sources) {
  for (const m of source.matchAll(/(?:src=["']|url\(['"]?)([^"')]+\.(?:svg|png|jpg|jpeg|webp))/gi)) {
    let ref = m[1].replace(/^\.\.\//, '');
    if (ref.startsWith('img/')) ref = 'assets/' + ref;
    refs.add(ref);
    if (!fs.existsSync(path.join(root, ref))) {
      console.error(`BROKEN: ${ref}`);
      broken++;
    }
  }
}
console.log(`Checked ${refs.size} image references across ${pages.length} pages and CSS.`);
console.log(broken ? `${broken} broken reference(s).` : 'OK — all images resolve.');
process.exit(broken ? 1 : 0);
