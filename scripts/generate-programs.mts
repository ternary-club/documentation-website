import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { compileTruman } from './truman-compiler.mts';
import { loadToolchain } from './wasm-toolchain.mts';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const programsDirectory = resolve(root, 'programs');
const budget = 1_000_000;

const toolchain = await loadToolchain();
const names = readdirSync(programsDirectory)
  .filter(file => file.endsWith('.try') || file.endsWith('.tru'))
  .map(file => ({ name: file.slice(0, -4), language: file.endsWith('.tru') ? 'truman' : 'terry' }))
  .sort((a, b) => a.name.localeCompare(b.name));

type Generated = { language: string; source: string; terry: string; listing: string; output: string };
const programs: Record<string, Generated> = {};
for (const { name, language } of names) {
  const file = `${name}.${language === 'truman' ? 'tru' : 'try'}`;
  const source = readFileSync(resolve(programsDirectory, file), 'utf8');
  const expected = readFileSync(resolve(programsDirectory, `${name}.out`), 'utf8');
  const terry = language === 'truman' ? compileTruman(resolve(programsDirectory, file)) : source;
  const build = toolchain.assemble(terry);
  if (!build.ok || build.listing === undefined) {
    throw new Error(`${file} does not assemble: ${JSON.stringify(build.diagnostics)}`);
  }
  const result = toolchain.run([], budget);
  if (result.mode !== toolchain.exited || result.exitStatus !== 0) {
    throw new Error(`${file} stopped with fault "${result.fault}" and status ${result.exitStatus}`);
  }
  if (result.output !== expected) {
    throw new Error(`${file} printed ${JSON.stringify(result.output)}, expected ${JSON.stringify(expected)}`);
  }
  programs[name] = { language, source, terry, listing: build.listing, output: result.output };
}

const target = resolve(root, 'src/generated/programs.json');
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, `${JSON.stringify(programs, null, 2)}\n`);
console.log(`verified and generated ${names.length} programs`);
