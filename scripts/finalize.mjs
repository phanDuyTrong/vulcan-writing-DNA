// Moves the single-file build (dist/app.html) to ./index.html and removes dist/.
import fs from 'node:fs';
fs.copyFileSync('dist/app.html', 'index.html');
fs.rmSync('dist', { recursive: true, force: true });
console.log('index.html written (' + (fs.statSync('index.html').size / 1e6).toFixed(2) + ' MB)');
