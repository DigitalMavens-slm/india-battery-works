/* Verifies every local asset referenced by the deploy folder exists. */
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..', 'public_html');
const pages = fs.readdirSync(root).filter(f => f.endsWith('.html'));
const cssFiles = [path.join(root, 'assets', 'css', 'style.css')];
let broken = 0;

function check(ref, source) {
  if (/^(?:https?:|data:|mailto:|tel:|#)/i.test(ref)) return;
  const clean = ref.split(/[?#]/)[0];
  const file = path.join(root, clean);
  if (!fs.existsSync(file)) {
    console.error(`BROKEN ${source}: ${ref}`);
    broken++;
  }
}

for (const page of pages) {
  const html = fs.readFileSync(path.join(root, page), 'utf8');
  for (const m of html.matchAll(/(?:src|href)=["']([^"']+)["']/gi)) check(m[1], page);
}
for (const css of cssFiles) {
  const text = fs.readFileSync(css, 'utf8');
  for (const m of text.matchAll(/url\(['"]?([^'")]+)['"]?\)/gi)) {
    const ref = path.posix.normalize(path.posix.join('assets/css', m[1]));
    check(ref, 'style.css');
  }
}

console.log(broken ? `${broken} broken reference(s)` : 'OK — all local references resolve.');
process.exit(broken ? 1 : 0);
