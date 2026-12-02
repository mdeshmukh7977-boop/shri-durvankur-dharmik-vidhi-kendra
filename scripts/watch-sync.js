const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const wwwDir = path.join(rootDir, 'www');
const watchedFiles = ['index.html', 'style.css', 'script.js'];

function syncFile(file) {
  const srcPath = path.join(rootDir, file);
  const destPath = path.join(wwwDir, file);
  if (!fs.existsSync(srcPath)) return;
  fs.mkdirSync(path.dirname(destPath), { recursive: true });
  fs.copyFileSync(srcPath, destPath);
  console.log(`[watch-sync] Synced ${file} -> www/${file}`);
}

watchedFiles.forEach((file) => {
  const fullPath = path.join(rootDir, file);
  if (!fs.existsSync(fullPath)) return;
  let timer = null;
  fs.watch(fullPath, () => {
    clearTimeout(timer);
    timer = setTimeout(() => syncFile(file), 100);
  });
});

const assetsSrc = path.join(rootDir, 'assets');
if (fs.existsSync(assetsSrc)) {
  let timer = null;
  fs.watch(assetsSrc, { recursive: true }, (_event, filename) => {
    if (!filename) return;
    clearTimeout(timer);
    timer = setTimeout(() => {
      const src = path.join(assetsSrc, filename);
      const dest = path.join(wwwDir, 'assets', filename);
      if (fs.existsSync(src) && fs.statSync(src).isFile()) {
        fs.mkdirSync(path.dirname(dest), { recursive: true });
        fs.copyFileSync(src, dest);
        console.log(`[watch-sync] Synced assets/${filename} -> www/assets/${filename}`);
      }
    }, 150);
  });
}

console.log('[watch-sync] Watching index.html, style.css, script.js, and assets/ for changes...');
