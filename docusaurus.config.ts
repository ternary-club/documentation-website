import { themes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Ternary Club',
  tagline: 'A virtual ternary computer you can program',
  url: 'https://ternary.cdias.dev',
  baseUrl: '/',
  trailingSlash: false,
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  favicon: 'img/favicon.ico',
  organizationName: 'ternary-club',
  projectName: 'documentation-website',
  markdown: {
    format: 'detect',
    hooks: { onBrokenMarkdownLinks: 'throw' },
  },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'pt-BR'],
    localeConfigs: {
      en: { label: 'English', htmlLang: 'en' },
      'pt-BR': { label: 'Português', htmlLang: 'pt-BR' },
    },
  },
  themeConfig: {
    navbar: {
      title: 'Ternary Club',
      logo: { alt: 'Ternary Club logo', src: 'img/logo.svg' },
      items: [
        { type: 'doc', docId: 'intro', position: 'left', label: 'Docs' },
        { to: '/#live-demo', label: 'Live demo', position: 'left' },
        { href: 'https://ternary-play.cdias.dev', label: 'Playground', position: 'left' },
        { to: '/#downloads', label: 'Downloads', position: 'left' },
        { to: '/about', label: 'About', position: 'left' },
        { type: 'localeDropdown', position: 'right' },
        { href: 'https://github.com/ternary-club', label: 'GitHub', position: 'right' },
      ],
    },
    footer: {
      style: 'light',
      links: [
        {
          title: 'Docs',
          items: [
            { label: 'Introduction', to: '/docs' },
            { label: 'Ternary primer', to: '/docs/primer/numbers' },
            { label: 'TAYLOR ISA', to: '/docs/reference/isa' },
          ],
        },
        {
          title: 'Project',
          items: [
            { label: 'Playground', href: 'https://ternary-play.cdias.dev' },
            { label: 'GitHub', href: 'https://github.com/ternary-club' },
            { label: 'About', to: '/about' },
          ],
        },
      ],
      copyright: 'Ternary Club. Released under the MIT license.',
    },
    colorMode: { respectPrefersColorScheme: true },
    prism: {
      theme: themes.github,
      darkTheme: themes.dracula,
      additionalLanguages: ['bash'],
    },
  } satisfies Preset.ThemeConfig,
  presets: [
    [
      'classic',
      {
        docs: { sidebarPath: './sidebars.ts' },
        blog: false,
        theme: { customCss: './src/css/custom.css' },
      } satisfies Preset.Options,
    ],
  ],
};

export default config;
