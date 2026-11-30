import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const trumanDirectory = resolve(root, process.env.TRUMAN_DIR ?? '../truman');
const executable = resolve(trumanDirectory, 'build', 'truman');

export function compileTruman(sourcePath: string): string {
  if (!existsSync(executable)) {
    throw new Error(`truman compiler not found at ${executable}; build it or set TRUMAN_DIR`);
  }
  const workDirectory = mkdtempSync(join(tmpdir(), 'truman-docs-'));
  try {
    const terryPath = join(workDirectory, 'program.try');
    execFileSync(executable, [sourcePath, '--emit-terry', terryPath, '-o', join(workDirectory, 'program.ter')], {
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    return readFileSync(terryPath, 'utf8');
  } finally {
    rmSync(workDirectory, { recursive: true, force: true });
  }
}
