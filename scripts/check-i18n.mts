import { readdirSync, statSync } from 'node:fs';
import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

function files(directory: string): string[] {
  return readdirSync(directory).flatMap(entry => {
    const path = resolve(directory, entry);
    return statSync(path).isDirectory() ? files(path) : [path];
  });
}

const pairs = [
  { source: resolve(root, 'docs'), translated: resolve(root, 'i18n/pt-BR/docusaurus-plugin-content-docs/current') },
  { source: resolve(root, 'src/pages'), translated: resolve(root, 'i18n/pt-BR/docusaurus-plugin-content-pages') },
];

const markup = /\.(md|mdx)$/;
const missing: string[] = [];
for (const { source, translated } of pairs) {
  const translatedPaths = new Set(files(translated).map(path => relative(translated, path)));
  for (const path of files(source).filter(file => markup.test(file))) {
    const relativePath = relative(source, path);
    if (!translatedPaths.has(relativePath)) missing.push(relative(root, resolve(translated, relativePath)));
  }
}

if (missing.length > 0) {
  throw new Error(`missing pt-BR translations:\n${missing.join('\n')}`);
}
console.log('every English page has a pt-BR translation');
