#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const root = __dirname;
const dist = path.join(root, 'dist');
const skip = new Set(['dist', '.git', 'node_modules', 'partials', 'build.js', 'netlify.toml', '.DS_Store']);

const header = fs.readFileSync(path.join(root, 'partials/header.html'), 'utf8').trim();
const footer = fs.readFileSync(path.join(root, 'partials/footer.html'), 'utf8').trim();

function copyDir(from, to) {
  fs.mkdirSync(to, { recursive: true });
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    if (skip.has(entry.name)) continue;
    const source = path.join(from, entry.name);
    const target = path.join(to, entry.name);
    if (entry.isDirectory()) copyDir(source, target);
    else fs.copyFileSync(source, target);
  }
}

function inject(file) {
  let html = fs.readFileSync(file, 'utf8');

  if (!html.includes('<site-header>')) {
    console.warn(`Brak <site-header> w ${path.relative(root, file)}`);
  }
  if (!html.includes('<site-footer>')) {
    console.warn(`Brak <site-footer> w ${path.relative(root, file)}`);
  }

  html = html
    .replace(/<site-header><\/site-header>/, header)
    .replace(/<site-footer><\/site-footer>/, footer)
    .replace(/[ \t]*<script src="[^"]*components\.js" defer><\/script>\n?/g, '');

  fs.writeFileSync(file, html);
}

fs.rmSync(dist, { recursive: true, force: true });
copyDir(root, dist);

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(file);
    else if (entry.name.endsWith('.html')) inject(file);
  }
}

walk(dist);
console.log(`Zbudowano ${path.relative(root, dist)}/`);
