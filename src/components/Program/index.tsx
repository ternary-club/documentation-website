import React from 'react';
import CodeBlock from '@theme/CodeBlock';
import { useLocalized, type Localized } from '../../lib/locale';
import programs from '../../generated/programs.json';

type Name = keyof typeof programs;

const labels: Localized<{ source: string; terry: string; output: string; listing: string }> = {
  en: { source: 'Program', terry: 'Generated TERRY', output: 'Output', listing: 'Listing' },
  'pt-BR': { source: 'Programa', terry: 'TERRY gerado', output: 'Saída', listing: 'Listagem' },
};

type Props = { name: Name; listing?: boolean; listingLines?: number };

export default function Program({ name, listing = false, listingLines }: Props): React.ReactElement {
  const t = useLocalized(labels);
  const program = programs[name];
  if (program === undefined) throw new Error(`unknown program ${name}`);
  const listingText = program.listing.trimEnd().split('\n').slice(0, listingLines).join('\n');
  return (
    <div data-program={name}>
      <CodeBlock title={`${name}.${program.language === 'truman' ? 'tru' : 'try'}`}>{program.source.trimEnd()}</CodeBlock>
      {program.language === 'truman' && <CodeBlock title={t.terry}>{program.terry.trimEnd()}</CodeBlock>}
      <CodeBlock title={t.output}>{program.output.trimEnd()}</CodeBlock>
      {listing && <CodeBlock title={t.listing}>{listingText}</CodeBlock>}
    </div>
  );
}
