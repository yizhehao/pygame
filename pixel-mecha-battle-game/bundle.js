import fs from 'fs';
import path from 'path';

// Read the built files
const htmlContent = fs.readFileSync(path.join('dist', 'index.html'), 'utf8');
const assetsDir = path.join('dist', 'assets');
const files = fs.readdirSync(assetsDir);
const cssFile = files.find(file => file.endsWith('.css'));
const jsFile = files.find(file => file.endsWith('.js'));

const cssContent = fs.readFileSync(path.join(assetsDir, cssFile), 'utf8');
const jsContent = fs.readFileSync(path.join(assetsDir, jsFile), 'utf8');

// Create the bundled HTML
const bundledHtml = htmlContent
  .replace(/<link rel="stylesheet" href=".*">/, `<style>${cssContent}</style>`)
  .replace(/<script type="module" src=".*"><\/script>/, `<script type="module">${jsContent}</script>`);

// Write the bundled HTML
fs.writeFileSync('bundle.html', bundledHtml);

console.log('Bundled successfully!');
