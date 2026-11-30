import React from 'react';
import Layout from '@theme/Layout';
import { useLocalized } from '../lib/locale';
import { home } from '../content/home';
import { Downloads, Features, GettingStarted, Hero } from '../components/Home';
import LiveDemo from '../components/Home/LiveDemo';

export default function HomePage(): React.ReactElement {
  const t = useLocalized(home);
  return (
    <Layout title="Ternary Club" description={t.tagline}>
      <Hero />
      <main>
        <Features />
        <LiveDemo />
        <GettingStarted />
        <Downloads />
      </main>
    </Layout>
  );
}
