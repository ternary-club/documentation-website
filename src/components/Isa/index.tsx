import React from 'react';
import { useLocale, useLocalized, type Localized } from '../../lib/locale';
import { glyph, isa, text, type Instruction, type Trit } from '../../lib/isa';
import classes from './styles.module.css';

const groupTitles: Localized<Record<string, string>> = {
  en: {
    control: 'Control',
    memory: 'Memory',
    move: 'Moves',
    stack: 'Stack',
    arithmetic: 'Arithmetic',
    compare: 'Compare',
    tritwise: 'Tritwise logic',
  },
  'pt-BR': {
    control: 'Controle',
    memory: 'Memória',
    move: 'Movimentação',
    stack: 'Pilha',
    arithmetic: 'Aritmética',
    compare: 'Comparação',
    tritwise: 'Lógica trit a trit',
  },
};

const labels = {
  en: {
    mnemonic: 'Mnemonic',
    opcode: 'Opcode',
    trits: 'Opcode trits',
    format: 'Format',
    operands: 'Operands',
    effect: 'Effect',
    fault: 'Fault',
    code: 'Code',
    when: 'Raised when',
    service: 'Service',
    name: 'Name',
    arguments: 'Arguments',
    result: 'Result',
    meaning: 'Meaning',
    relation: 'Relation',
    branch: 'Branch when sign is',
    alias: 'Alias',
    expands: 'Expands to',
    fields: 'Fields a, b, imm',
    none: 'none',
    equal: 'equal to',
    notEqual: 'different from',
    inputs: 'x \\ y',
  },
  'pt-BR': {
    mnemonic: 'Mnemônico',
    opcode: 'Opcode',
    trits: 'Trits do opcode',
    format: 'Formato',
    operands: 'Operandos',
    effect: 'Efeito',
    fault: 'Falha',
    code: 'Código',
    when: 'Ocorre quando',
    service: 'Serviço',
    name: 'Nome',
    arguments: 'Argumentos',
    result: 'Resultado',
    meaning: 'Significado',
    relation: 'Relação',
    branch: 'Desvia quando o sinal é',
    alias: 'Apelido',
    expands: 'Equivale a',
    fields: 'Campos a, b, imm',
    none: 'nenhum',
    equal: 'igual a',
    notEqual: 'diferente de',
    inputs: 'x \\ y',
  },
} satisfies Localized<Record<string, string>>;

function useLabels() {
  return useLocalized(labels);
}

function signed(value: number): string {
  return value > 0 ? `+${value}` : String(value);
}

export function InstructionCount(): React.ReactElement {
  return <>{isa.instructionCount}</>;
}

export function IsaVersion(): React.ReactElement {
  return <>{isa.isaVersion}</>;
}

export function InstructionTable(): React.ReactElement {
  const locale = useLocale();
  const t = useLabels();
  const titles = useLocalized(groupTitles);
  return (
    <>
      {isa.groups.map(group => {
        const title = titles[group];
        if (title === undefined) throw new Error(`no title for instruction group ${group}`);
        return (
          <section key={group}>
            <h3 id={`group-${group}`}>{title}</h3>
            <table className={classes.table}>
              <thead>
                <tr>
                  <th>{t.mnemonic}</th>
                  <th>{t.opcode}</th>
                  <th>{t.trits}</th>
                  <th>{t.format}</th>
                  <th>{t.operands}</th>
                  <th>{t.effect}</th>
                </tr>
              </thead>
              <tbody>
                {isa.instructions
                  .filter(instruction => instruction.group === group)
                  .map(instruction => (
                    <tr key={instruction.mnemonic} data-mnemonic={instruction.mnemonic} id={`isa-${instruction.mnemonic}`}>
                      <td>
                        <code>{instruction.mnemonic}</code>
                      </td>
                      <td>{signed(instruction.opcode)}</td>
                      <td>
                        <code>{instruction.opcodeTrits}</code>
                      </td>
                      <td>{instruction.format}</td>
                      <td>{instruction.operands.length > 0 ? <code>{instruction.operands.join(', ')}</code> : t.none}</td>
                      <td>{text(instruction.effect, locale)}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </section>
        );
      })}
    </>
  );
}

export function FormatTable(): React.ReactElement {
  const t = useLabels();
  return (
    <table className={classes.table}>
      <thead>
        <tr>
          <th>{t.format}</th>
          <th>{t.operands}</th>
          <th>a</th>
          <th>b</th>
          <th>imm</th>
        </tr>
      </thead>
      <tbody>
        {isa.formats.map(format => (
          <tr key={format.name}>
            <td>
              <code>{format.name}</code>
            </td>
            <td>{format.operands.length > 0 ? <code>{format.operands.join(', ')}</code> : t.none}</td>
            <td>{format.fields.a}</td>
            <td>{format.fields.b}</td>
            <td>{format.fields.imm}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function ConditionTable(): React.ReactElement {
  const t = useLabels();
  return (
    <table className={classes.table}>
      <thead>
        <tr>
          <th>{t.relation}</th>
          <th>{t.branch}</th>
        </tr>
      </thead>
      <tbody>
        {isa.conditions.map(condition => (
          <tr key={condition.relation}>
            <td>
              <code>{condition.relation}</code>
            </td>
            <td>
              {condition.polarity > 0 ? t.equal : t.notEqual} <code>{glyph(condition.value)}</code>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function AliasTable(): React.ReactElement {
  const t = useLabels();
  return (
    <table className={classes.table}>
      <thead>
        <tr>
          <th>{t.alias}</th>
          <th>{t.expands}</th>
        </tr>
      </thead>
      <tbody>
        {isa.aliases.map(alias => (
          <tr key={alias.alias}>
            <td>
              <code>{alias.alias}</code>
            </td>
            <td>
              <code>{alias.condition === null ? alias.target : `${alias.target} ${alias.condition}`}</code>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const trits: Trit[] = [-1, 0, 1];

function TruthTable({ instruction }: { instruction: Instruction }): React.ReactElement {
  const t = useLabels();
  const table = instruction.truthTable;
  if (table === null) throw new Error(`${instruction.mnemonic} has no truth table`);
  const dyadic = Array.isArray(table[0]);
  return (
    <figure className={classes.truth} data-truth={instruction.mnemonic}>
      <figcaption>
        <code>{instruction.mnemonic}</code>
      </figcaption>
      {dyadic ? (
        <table>
          <thead>
            <tr>
              <th>{t.inputs}</th>
              {trits.map(y => (
                <th key={y}>{glyph(y)}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {(table as Trit[][]).map((row, index) => (
              <tr key={index}>
                <th>{glyph(trits[index])}</th>
                {row.map((value, column) => (
                  <td key={column}>{glyph(value)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <table>
          <thead>
            <tr>
              <th>x</th>
              {trits.map(x => (
                <th key={x}>{glyph(x)}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <th>{instruction.mnemonic}</th>
              {(table as Trit[]).map((value, index) => (
                <td key={index}>{glyph(value)}</td>
              ))}
            </tr>
          </tbody>
        </table>
      )}
    </figure>
  );
}

export function TruthTables(): React.ReactElement {
  return (
    <div className={classes.truthGrid}>
      {isa.instructions
        .filter(instruction => instruction.truthTable !== null)
        .map(instruction => (
          <TruthTable key={instruction.mnemonic} instruction={instruction} />
        ))}
    </div>
  );
}

export function FaultTable(): React.ReactElement {
  const locale = useLocale();
  const t = useLabels();
  return (
    <table className={classes.table}>
      <thead>
        <tr>
          <th>{t.code}</th>
          <th>{t.fault}</th>
          <th>{t.when}</th>
        </tr>
      </thead>
      <tbody>
        {isa.faults.map(fault => (
          <tr key={fault.name} data-fault={fault.name}>
            <td>{fault.code}</td>
            <td>
              <code>{fault.name}</code>
            </td>
            <td>{text(fault.when, locale)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function HostCallTable(): React.ReactElement {
  const locale = useLocale();
  const t = useLabels();
  return (
    <table className={classes.table}>
      <thead>
        <tr>
          <th>{t.service}</th>
          <th>{t.name}</th>
          <th>{t.arguments}</th>
          <th>{t.result}</th>
        </tr>
      </thead>
      <tbody>
        {isa.hostCalls.map(call => (
          <tr key={call.name} data-host-call={call.name}>
            <td>{call.service}</td>
            <td>
              <code>{call.name}</code>
            </td>
            <td>
              {call.args.length === 0 ? (
                t.none
              ) : (
                <ol className={classes.arguments}>
                  {call.args.map((argument, index) => (
                    <li key={index}>{text(argument, locale)}</li>
                  ))}
                </ol>
              )}
            </td>
            <td>{text(call.result, locale)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function HostErrorTable(): React.ReactElement {
  const locale = useLocale();
  const t = useLabels();
  return (
    <table className={classes.table}>
      <thead>
        <tr>
          <th>{t.code}</th>
          <th>{t.meaning}</th>
        </tr>
      </thead>
      <tbody>
        {isa.hostErrors.map(error => (
          <tr key={error.code}>
            <td>{error.code}</td>
            <td>{text(error.meaning, locale)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function HostCallRule(): React.ReactElement {
  const locale = useLocale();
  return <>{text(isa.hostCallRule, locale)}</>;
}

export function DefaultMemory(): React.ReactElement {
  const locale = useLocale();
  const formatted = isa.memory.defaultSizeTrytes.toLocaleString(locale);
  return (
    <>
      {isa.memory.defaultSizeName} ({formatted})
    </>
  );
}

const fieldMeanings: Localized<Record<string, string>> = {
  en: {
    opcode: 'Balanced value from -40 to 40. 0 and unassigned values raise ILLEGAL.',
    a: 'Register operand, or the condition for BRT.',
    b: 'Register operand, or "none" for a memory base.',
    long: '0: the immediate is the short field. +: the immediate is the next word and the short field must be zero. -: ILLEGAL.',
    short: 'A 14-trit balanced immediate.',
  },
  'pt-BR': {
    opcode: 'Valor balanceado de -40 a 40. O 0 e os valores não atribuídos causam ILLEGAL.',
    a: 'Operando registrador, ou a condição de BRT.',
    b: 'Operando registrador, ou "nenhum" para uma base de memória.',
    long: '0: o imediato é o campo curto. +: o imediato é a próxima palavra e o campo curto deve ser zero. -: ILLEGAL.',
    short: 'Um imediato balanceado de 14 trits.',
  },
};

const fieldLabels = {
  en: { field: 'Field', trits: 'Trits', meaning: 'Meaning' },
  'pt-BR': { field: 'Campo', trits: 'Trits', meaning: 'Significado' },
} satisfies Localized<Record<string, string>>;

export function InstructionFieldTable(): React.ReactElement {
  const meanings = useLocalized(fieldMeanings);
  const t = useLocalized(fieldLabels);
  return (
    <table className={classes.table}>
      <thead>
        <tr>
          <th>{t.trits}</th>
          <th>{t.field}</th>
          <th>{t.meaning}</th>
        </tr>
      </thead>
      <tbody>
        {isa.instructionWord.fields.map(field => {
          const meaning = meanings[field.name];
          if (meaning === undefined) throw new Error(`no description for instruction field ${field.name}`);
          return (
            <tr key={field.name}>
              <td>{field.from === field.to ? field.from : `${field.from}..${field.to}`}</td>
              <td>
                <code>{field.name}</code>
              </td>
              <td>{meaning}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

export function CallingConvention(): React.ReactElement {
  const locale = useLocale();
  const c = isa.callingConvention;
  const list = (items: string[]) => items.map(item => `${item}`).join(', ');
  return locale === 'pt-BR' ? (
    <ul>
      <li>
        Argumentos em <code>{list(c.arguments)}</code>; resultado em <code>{c.result}</code>.
      </li>
      <li>
        As linhas <code>{list(c.calleeSaved)}</code> são preservadas pela função chamada.
      </li>
      <li>
        As linhas <code>{list(c.assemblerScratch)}</code> são rascunho do assembler e podem ser alteradas por quem chama (<code>{c.tripleScratch}</code> é o rascunho de triple).
      </li>
      <li>
        <code>sp</code> é preservado em chamadas. O status não é.
      </li>
    </ul>
  ) : (
    <ul>
      <li>
        Arguments go in <code>{list(c.arguments)}</code>; the result comes back in <code>{c.result}</code>.
      </li>
      <li>
        Rows <code>{list(c.calleeSaved)}</code> are callee-saved.
      </li>
      <li>
        Rows <code>{list(c.assemblerScratch)}</code> are assembler scratch and caller-saved (<code>{c.tripleScratch}</code> is the triple scratch register).
      </li>
      <li>
        <code>sp</code> is preserved across calls. The status is not.
      </li>
    </ul>
  );
}
