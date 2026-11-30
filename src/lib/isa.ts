import generated from '../generated/isa.json';
import type { Locale } from './locale';

export type Trit = -1 | 0 | 1;

export type Text = { en: string; 'pt-BR': string };

export type Instruction = {
  opcode: number;
  opcodeTrits: string;
  mnemonic: string;
  format: string;
  operands: string[];
  group: string;
  effect: Text;
  truthTable: Trit[] | Trit[][] | null;
};

export type Fault = { code: number; name: string; when: Text };

export type HostCall = { service: number; name: string; args: Text[]; result: Text };

export type HostError = { code: number; meaning: Text };

export type Format = { name: string; operands: string[]; fields: Record<string, string> };

export type Condition = { relation: string; value: number; polarity: number };

export type Alias = { alias: string; target: string; condition: string | null };

export type Isa = {
  isaVersion: string;
  instructionCount: number;
  groups: string[];
  opcodeWidth: number;
  units: Record<string, number>;
  instructionWord: { widthTrytes: number; fields: { name: string; from: number; to: number }[] };
  registers: { rows: string[]; views: string[]; triples: Record<string, string> };
  conditions: Condition[];
  aliases: Alias[];
  formats: Format[];
  instructions: Instruction[];
  faults: Fault[];
  hostCalls: HostCall[];
  hostErrors: HostError[];
  hostCallRule: Text;
  callingConvention: {
    arguments: string[];
    result: string;
    calleeSaved: string[];
    assemblerScratch: string[];
    tripleScratch: string;
  };
  memory: { defaultSizeTrytes: number; defaultSizeName: string };
};

export const isa = generated as unknown as Isa;

export function text(value: Text, locale: Locale): string {
  return value[locale];
}

export function glyph(trit: number): string {
  return trit < 0 ? '-' : trit > 0 ? '+' : '0';
}
