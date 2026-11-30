import React, { useEffect, useState } from 'react';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import { useLocalized } from '../../lib/locale';
import { home, playgroundUrl } from '../../content/home';
import programs from '../../generated/programs.json';
import { useToolchain } from '../../lib/useToolchain';
import classes from './styles.module.css';

const exampleNames = ['hello', 'fibonacci', 'classify', 'trilean'] as const;
const settings = { budget: 1_000_000, input: [], breakpointLines: [] };

export default function LiveDemo(): React.ReactElement {
  const t = useLocalized(home).demo;
  useBrokenLinks().collectAnchor('live-demo');
  const toolchain = useToolchain();
  const [example, setExample] = useState<(typeof exampleNames)[number]>('hello');
  const [source, setSource] = useState<string>(programs.hello.source);
  const [pendingRun, setPendingRun] = useState(false);
  const { build, snapshot, output, loaded, send, assemble } = toolchain;

  useEffect(() => {
    if (pendingRun && build?.ok) {
      setPendingRun(false);
      send({ kind: 'run' });
    }
    if (pendingRun && build && !build.ok) setPendingRun(false);
  }, [build, pendingRun, send]);

  const run = () => {
    setPendingRun(true);
    assemble(source, settings);
  };

  const chooseExample = (name: (typeof exampleNames)[number]) => {
    setExample(name);
    setSource(programs[name].source);
  };

  const phase = snapshot?.phase;
  const busy = pendingRun || phase === 'running';
  let status = loaded ? t.ready : t.loading;
  if (busy) status = t.running;
  else if (phase === 'exited') status = t.exited(snapshot?.state.exitStatus ?? 0);
  else if (phase === 'faulted') status = t.faulted(snapshot?.state.fault ?? '');

  return (
    <section className={classes.section} id="live-demo">
      <h2>{t.title}</h2>
      <p className={classes.lead}>{t.intro}</p>
      <div className={classes.demo}>
        <div className={classes.pane}>
          <div className={classes.toolbar}>
            <label>
              {t.example}{' '}
              <select value={example} onChange={event => chooseExample(event.target.value as (typeof exampleNames)[number])}>
                {exampleNames.map(name => (
                  <option key={name} value={name}>
                    {name}.try
                  </option>
                ))}
              </select>
            </label>
            <button className="button button--primary" disabled={!loaded || busy} onClick={run} data-testid="demo-run">
              {t.run}
            </button>
          </div>
          <textarea
            className={classes.editor}
            aria-label={t.sourceLabel}
            data-testid="demo-source"
            spellCheck={false}
            value={source}
            onChange={event => setSource(event.target.value)}
          />
        </div>
        <div className={classes.pane}>
          <div className={classes.toolbar}>
            <strong>{t.output}</strong>
            <span data-testid="demo-status">{status}</span>
          </div>
          <pre className={classes.output} data-testid="demo-output">
            {output}
          </pre>
          {build && !build.ok && (
            <div className={classes.errors} data-testid="demo-errors">
              <strong>{t.errors}</strong>
              <ul>
                {build.diagnostics.map((diagnostic, index) => (
                  <li key={index}>
                    {diagnostic.line}:{diagnostic.column} {diagnostic.message}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
      <p>
        <a href={playgroundUrl}>{t.openPlayground}</a>
      </p>
    </section>
  );
}
