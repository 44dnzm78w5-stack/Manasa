import { access, mkdir, copyFile, rm } from 'node:fs/promises';

await access('index.html');
await access('src/main.js');
await access('src/styles.css');
await access('src/payments.js');
await rm('dist', { recursive: true, force: true });
await mkdir('dist/src', { recursive: true });
await copyFile('index.html', 'dist/index.html');
await copyFile('src/main.js', 'dist/src/main.js');
await copyFile('src/styles.css', 'dist/src/styles.css');
await copyFile('src/payments.js', 'dist/src/payments.js');
console.log('Static build completed in dist/.');
