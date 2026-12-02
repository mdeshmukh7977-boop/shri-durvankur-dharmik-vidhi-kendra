const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const wwwDir = path.join(rootDir, 'www');

function copyRecursive(src, dest) {
  const exists = fs.existsSync(src);
  const stats = exists && fs.statSync(src);
  const isDirectory = exists && stats.isDirectory();

  if (isDirectory) {
    if (!fs.existsSync(dest)) {
      fs.mkdirSync(dest, { recursive: true });
    }
    fs.readdirSync(src).forEach((childItemName) => {
      copyRecursive(path.join(src, childItemName), path.join(dest, childItemName));
    });
  } else {
    fs.copyFileSync(src, dest);
  }
}

console.log('Building Shri Durvankur web assets for mobile...');

// Clean and recreate www directory
if (fs.existsSync(wwwDir)) {
  fs.rmSync(wwwDir, { recursive: true, force: true });
}
fs.mkdirSync(wwwDir, { recursive: true });

// Copy or hard-link root files so edits stay synced
const filesToCopy = [
  'index.html',
  'style.css',
  'script.js',
  'google634a7c63c3842253.html',
  'sitemap.xml'
];
filesToCopy.forEach((file) => {
  const srcPath = path.join(rootDir, file);
  const destPath = path.join(wwwDir, file);
  if (fs.existsSync(srcPath)) {
    try {
      fs.linkSync(srcPath, destPath);
      console.log(`Linked ${file} <-> www/${file}`);
    } catch {
      fs.copyFileSync(srcPath, destPath);
      console.log(`Copied ${file} -> www/${file}`);
    }
  }
});

// Copy assets folder
const assetsSrc = path.join(rootDir, 'assets');
const assetsDest = path.join(wwwDir, 'assets');
if (fs.existsSync(assetsSrc)) {
  copyRecursive(assetsSrc, assetsDest);
  console.log('Copied assets directory -> www/assets');
}

console.log('Build completed successfully! Assets ready in www/');
