import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

type Trit = -1 | 0 | 1;
type TruthTable = Trit[] | Trit[][];

type SourceInstruction = {
  opcode: number;
  mnemonic: string;
  format: string;
  group: string;
  effect: string;
  truthTable?: TruthTable;
};

type SourceIsa = {
  isaVersion: string;
  instruction: { widthTrytes: number; fields: { name: string; trits: [number, number] }[] };
  units: Record<string, number>;
  registerField: {
    row: { values: Record<string, number> };
    view: { values: Record<string, number> };
    tripleRows: Record<string, string>;
  };
  conditionTable: { relation: string; value: number; polarity: number }[];
  aliases: Record<string, string | { BRT: string[] }>;
  formats: Record<string, { operands: string[]; fields: Record<string, string> }>;
  instructions: SourceInstruction[];
  faults: { code: number; name: string; when: string }[];
  hostCalls: { service: number; name: string; args: string[]; result: string }[];
  hostErrors: Record<string, string>;
  hostCallRegisters: { rule: string };
  callingConvention: {
    arguments: string[];
    result: string;
    calleeSaved: string[];
    assemblerScratch: string[];
    tripleScratch: string;
  };
  memory: { defaultSizeTrytes: number; defaultSizeName: string };
};

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const taylor = resolve(root, process.env.TAYLOR_DIR ?? '../taylor');
const source: SourceIsa = JSON.parse(readFileSync(resolve(taylor, 'spec/isa.json'), 'utf8'));
const portuguese: Record<string, string> = JSON.parse(
  readFileSync(resolve(root, 'scripts/isa-pt-BR.json'), 'utf8'),
);

const opcodeWidth = 4;
const glyph = (trit: number) => (trit < 0 ? '-' : trit > 0 ? '+' : '0');

function balancedTrits(value: number, width: number): string {
  let rest = value;
  let digits = '';
  for (let i = 0; i < width; i++) {
    const remainder = ((rest % 3) + 3) % 3;
    const trit = remainder === 2 ? -1 : remainder;
    digits = glyph(trit) + digits;
    rest = (rest - trit) / 3;
  }
  if (rest !== 0) throw new Error(`${value} does not fit in ${width} trits`);
  return digits;
}

const used = new Set<string>();
function text(english: string) {
  const translated = portuguese[english];
  if (translated === undefined) {
    throw new Error(`missing pt-BR translation in scripts/isa-pt-BR.json for: ${english}`);
  }
  used.add(english);
  return { en: english, 'pt-BR': translated };
}

const instructions = [...source.instructions]
  .sort((a, b) => a.opcode - b.opcode)
  .map(instruction => {
    const format = source.formats[instruction.format];
    if (!format) throw new Error(`unknown format ${instruction.format} on ${instruction.mnemonic}`);
    return {
      opcode: instruction.opcode,
      opcodeTrits: balancedTrits(instruction.opcode, opcodeWidth),
      mnemonic: instruction.mnemonic,
      format: instruction.format,
      operands: format.operands,
      group: instruction.group,
      effect: text(instruction.effect),
      truthTable: instruction.truthTable ?? null,
    };
  });

const aliases = Object.entries(source.aliases).map(([alias, target]) =>
  typeof target === 'string'
    ? { alias, target, condition: null }
    : { alias, target: Object.keys(target)[0], condition: Object.values(target)[0][0] },
);

const groups = [...new Set(instructions.map(instruction => instruction.group))];

const generated = {
  isaVersion: source.isaVersion,
  instructionCount: instructions.length,
  groups,
  opcodeWidth,
  units: source.units,
  instructionWord: {
    widthTrytes: source.instruction.widthTrytes,
    fields: source.instruction.fields.map(field => ({ name: field.name, from: field.trits[0], to: field.trits[1] })),
  },
  registers: {
    rows: Object.keys(source.registerField.row.values),
    views: Object.keys(source.registerField.view.values),
    triples: source.registerField.tripleRows,
  },
  conditions: source.conditionTable,
  aliases,
  formats: Object.entries(source.formats).map(([name, format]) => ({
    name,
    operands: format.operands,
    fields: format.fields,
  })),
  instructions,
  faults: source.faults.map(fault => ({ ...fault, when: text(fault.when) })),
  hostCalls: source.hostCalls.map(call => ({
    service: call.service,
    name: call.name,
    args: call.args.map(text),
    result: text(call.result),
  })),
  hostErrors: Object.entries(source.hostErrors).map(([code, meaning]) => ({
    code: Number(code),
    meaning: text(meaning),
  })),
  hostCallRule: text(source.hostCallRegisters.rule),
  callingConvention: source.callingConvention,
  memory: source.memory,
};

const stale = Object.keys(portuguese).filter(english => !used.has(english));
if (stale.length > 0) {
  throw new Error(`unused entries in scripts/isa-pt-BR.json: ${stale.join(' | ')}`);
}

const target = resolve(root, 'src/generated/isa.json');
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, `${JSON.stringify(generated, null, 2)}\n`);
console.log(`generated ${target}: ${instructions.length} instructions, ${source.faults.length} faults, ${source.hostCalls.length} host calls`);
