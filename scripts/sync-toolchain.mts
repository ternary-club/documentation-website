import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const playground = resolve(root, process.env.PLAYGROUND_DIR ?? '../playground-frontend');
const wasmSource = resolve(playground, 'public/toolchain.wasm');
const workerSource = resolve(playground, 'src/toolchain/worker.ts');
const protocolSource = resolve(playground, 'src/toolchain/protocol.ts');

if (!existsSync(workerSource)) {
  throw new Error(`playground-frontend not found at ${playground}; set PLAYGROUND_DIR`);
}

if (process.argv.includes('--build-wasm') || !existsSync(wasmSource)) {
  execFileSync('./wasm/build.sh', { cwd: playground, stdio: 'inherit' });
}

mkdirSync(resolve(root, 'src/toolchain'), { recursive: true });
copyFileSync(protocolSource, resolve(root, 'src/toolchain/protocol.ts'));

mkdirSync(resolve(root, 'static'), { recursive: true });
copyFileSync(wasmSource, resolve(root, 'static/toolchain.wasm'));

await build({
  entryPoints: [workerSource],
  outfile: resolve(root, 'static/toolchain-worker.js'),
  bundle: true,
  format: 'iife',
  target: 'es2022',
  minify: true,
  banner: { js: 'const toolchainBase = new URL(".", self.location.href).pathname;' },
  define: { 'import.meta.env.BASE_URL': 'toolchainBase' },
});

console.log(`synced the toolchain worker, protocol and wasm from ${playground}`);
