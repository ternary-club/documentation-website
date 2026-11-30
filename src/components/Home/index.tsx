import React from 'react';
import Link from '@docusaurus/Link';
import clsx from 'clsx';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import TriangleGroup from '@site/static/img/triangle-group.svg';
import SquarePile from '@site/static/img/square-pile.svg';
import Window from '@site/static/img/window.svg';
import Animals from '@site/static/img/animals.svg';
import Taylor from '@site/static/img/taylor.svg';
import Terry from '@site/static/img/terry.svg';
import { useLocalized } from '../../lib/locale';
import { home, playgroundUrl, repositories } from '../../content/home';
import classes from './styles.module.css';

const featureIcons = [TriangleGroup, SquarePile, Window];

export function Hero(): React.ReactElement {
  const t = useLocalized(home);
  return (
    <header className={classes.hero}>
      <div className={classes.heroText}>
        <h1 className={classes.title}>Ternary Club</h1>
        <p className={classes.tagline}>{t.tagline}</p>
        <p className={classes.description}>{t.description}</p>
        <div className={classes.buttons}>
          <Link className="button button--primary button--lg" to="/docs">
            {t.docsButton}
          </Link>
          <Link className="button button--outline button--primary button--lg" href={playgroundUrl}>
            {t.playgroundButton}
          </Link>
        </div>
      </div>
      <div className={classes.animals}>
        <span>{t.animalsTop}</span>
        <Animals className={classes.animalsImage} role="img" aria-label="Terry and Taylor" />
        <span>{t.animalsBottom}</span>
      </div>
    </header>
  );
}

export function Features(): React.ReactElement {
  const t = useLocalized(home);
  return (
    <div className={classes.features}>
      {t.features.map((feature, index) => {
        const Icon = featureIcons[index];
        return (
          <div key={feature.title} className={classes.feature}>
            <Icon width={72} height={72} aria-hidden="true" />
            <h3>{feature.title}</h3>
            <p>{feature.text}</p>
          </div>
        );
      })}
    </div>
  );
}

export function GettingStarted(): React.ReactElement {
  const t = useLocalized(home).start;
  useBrokenLinks().collectAnchor('getting-started');
  return (
    <section className={classes.section} id="getting-started">
      <h2>{t.title}</h2>
      <p className={classes.lead}>{t.intro}</p>
      <ol className={classes.steps}>
        {t.steps.map(step => (
          <li key={step.title}>
            <strong>{step.title}</strong>
            <p>{step.text}</p>
            {step.command && <pre className={classes.command}>{step.command}</pre>}
          </li>
        ))}
      </ol>
      <Link to="/docs/tutorials/first-program">{t.next}</Link>
    </section>
  );
}

export function Downloads(): React.ReactElement {
  const t = useLocalized(home).downloads;
  useBrokenLinks().collectAnchor('downloads');
  const cards = [
    { ...t.taylor, repository: repositories.taylor, Art: Taylor },
    { ...t.terryc, repository: repositories.terryc, Art: Terry },
    { ...t.truman, repository: repositories.truman, Art: null },
  ];
  return (
    <section className={classes.section} id="downloads">
      <h2>{t.title}</h2>
      <p className={classes.lead}>{t.intro}</p>
      <div className={classes.cards}>
        {cards.map(card => (
          <div key={card.name} className={classes.card}>
            {card.Art && <card.Art className={classes.cardArt} aria-hidden="true" />}
            <h3>{card.name}</h3>
            <p>{card.text}</p>
            <Link className="button button--primary button--block" href={`${card.repository}/releases/latest`}>
              {t.release}
            </Link>
            <Link className="button button--outline button--primary button--block" href={card.repository}>
              {t.source}
            </Link>
          </div>
        ))}
      </div>
      <h3>{t.imagesTitle}</h3>
      <div className={classes.images}>
        {t.images.map(image => (
          <div key={image.name} className={clsx(classes.card, classes.imageCard)}>
            <strong>{image.name}</strong>
            <p>{image.text}</p>
            <pre className={classes.command}>{image.command}</pre>
          </div>
        ))}
      </div>
      <p>{t.note}</p>
      <div className={classes.playgroundCard}>
        <h3>{t.playground}</h3>
        <p>{t.playgroundText}</p>
        <Link className="button button--primary" href={playgroundUrl}>
          {playgroundUrl.replace('https://', '')}
        </Link>
      </div>
    </section>
  );
}

