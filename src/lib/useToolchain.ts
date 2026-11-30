import { useCallback, useEffect, useRef, useState } from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import type { BuildResult, Request, Response, RunSettings, Snapshot } from '../toolchain/protocol';

const OUTPUT_LIMIT = 100000;

export type Toolchain = {
  loaded: boolean;
  build: BuildResult | null;
  snapshot: Snapshot | null;
  output: string;
  assemble: (source: string, settings: RunSettings) => void;
  send: (request: Request) => void;
};

export function useToolchain(): Toolchain {
  const workerUrl = useBaseUrl('toolchain-worker.js');
  const worker = useRef<Worker | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [build, setBuild] = useState<BuildResult | null>(null);
  const [snapshot, setSnapshot] = useState<Snapshot | null>(null);
  const [output, setOutput] = useState('');

  useEffect(() => {
    const instance = new Worker(workerUrl);
    instance.onmessage = (event: MessageEvent<Response>) => {
      const response = event.data;
      if (response.kind === 'loaded') setLoaded(true);
      if (response.kind === 'built') {
        setBuild(response.result);
        setSnapshot(null);
        setOutput('');
      }
      if (response.kind === 'snapshot') {
        setSnapshot(response.snapshot);
        if (response.snapshot.phase === 'ready') setOutput('');
        else if (response.snapshot.output) {
          setOutput(previous => (previous + response.snapshot.output).slice(-OUTPUT_LIMIT));
        }
      }
    };
    worker.current = instance;
    return () => instance.terminate();
  }, [workerUrl]);

  const send = useCallback((request: Request) => worker.current?.postMessage(request), []);

  const assemble = useCallback(
    (source: string, settings: RunSettings) => send({ kind: 'build', source, language: 'terry', settings }),
    [send],
  );

  return { loaded, build, snapshot, output, assemble, send };
}
