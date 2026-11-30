import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

type Exports = {
  memory: WebAssembly.Memory;
  _initialize?: () => void;
  alloc: (size: number) => number;
  release: (pointer: number) => void;
  assemble: (pointer: number, length: number) => number;
  vm_reset: (memory: number, budget: number, inputCsv: number) => number;
  vm_run: (maxSteps: number) => number;
  vm_state: () => number;
  vm_take_output: () => number;
};

export type Build = { ok: boolean; diagnostics: { line: number; column: number; message: string }[]; listing?: string };
export type Execution = { output: string; mode: number; fault: string; exitStatus: number; steps: number };

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const MODE_RUNNING = 0;
const MODE_EXITED = 1;
const MEMORY_TRYTES = 177147;
const encoder = new TextEncoder();
const decoder = new TextDecoder();

export async function loadToolchain() {
  const bytes = readFileSync(resolve(root, 'static/toolchain.wasm'));
  const { instance } = await WebAssembly.instantiate(bytes, {});
  const wasm = instance.exports as unknown as Exports;
  wasm._initialize?.();

  const readString = (pointer: number) => {
    const memory = new Uint8Array(wasm.memory.buffer);
    let end = pointer;
    while (memory[end] !== 0) end++;
    return decoder.decode(memory.subarray(pointer, end));
  };

  const withString = <T,>(text: string, use: (pointer: number, length: number) => T): T => {
    const encoded = encoder.encode(text);
    const pointer = wasm.alloc(encoded.length + 1);
    const view = new Uint8Array(wasm.memory.buffer, pointer, encoded.length + 1);
    view.set(encoded);
    view[encoded.length] = 0;
    try {
      return use(pointer, encoded.length);
    } finally {
      wasm.release(pointer);
    }
  };

  const assemble = (source: string): Build =>
    withString(source, (pointer, length) => JSON.parse(readString(wasm.assemble(pointer, length))));

  const run = (input: number[], budget: number): Execution => {
    const ready = withString(input.join(','), pointer => wasm.vm_reset(MEMORY_TRYTES, budget, pointer));
    if (ready !== 1) throw new Error('the assembled program could not be loaded');
    let mode = MODE_RUNNING;
    while (mode === MODE_RUNNING) mode = wasm.vm_run(50000);
    const state = JSON.parse(readString(wasm.vm_state()));
    const output = readString(wasm.vm_take_output());
    return { output, mode, fault: state.fault, exitStatus: state.exitStatus, steps: state.steps };
  };

  return { assemble, run, exited: MODE_EXITED };
}
