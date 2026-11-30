import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

export type Locale = 'en' | 'pt-BR';

export type Localized<T> = Record<Locale, T>;

export function useLocale(): Locale {
  const { i18n } = useDocusaurusContext();
  return i18n.currentLocale === 'pt-BR' ? 'pt-BR' : 'en';
}

export function useLocalized<T>(values: Localized<T>): T {
  return values[useLocale()];
}
