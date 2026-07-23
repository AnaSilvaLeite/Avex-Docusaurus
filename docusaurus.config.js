// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import {themes as prismThemes} from 'prism-react-renderer';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'AVEX',
  favicon: 'img/Logo_AVEX.png',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://your-docusaurus-site.example.com',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'facebook', // Usually your GitHub org/user name.
  projectName: 'docusaurus', // Usually your repo name.

  onBrokenLinks: 'throw',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',
          // Useful options to enforce blogging best practices
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Replace with your project's social card
      image: 'img/Logo_AVEX.png',
      colorMode: {
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: 'Avex',
        logo: {
          alt: 'My Site Logo',
          src: 'img/Logo_AVEX.png',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: 'Documentação',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Documentação',
            items: [
              {
                label: 'Equipe',
                to: '/docs/Equipe',
              },
              {
                label: 'Introdução',
                to: '/docs/intro',
              },
              {
                label: 'Objetivos',
                to: '/docs/Objetivos',
              },
              {
                label: 'Tecnologias e Ferramentas',
                to: '/docs/Tecnologia',
              },
              {
                label: 'Melhorias Futuras',
                to: '/docs/MelhoriasFuturas',
              },
            ],
          },
          {
            title: 'Links',
            items: [
              {
                label: 'Figma - Avex',
                href: 'https://www.figma.com/design/0cXfjbbldXdn06gdsV6jfP/AVEX?node-id=563-2123&t=JJXFQteAf8lXniuJ-0',
              },
              {
                label: 'Apresentação - Avex',
                href: 'https://www.canva.com/design/DAHQCGYpMh8/vgz0CaimUi5QWpk6D8mHnQ/edit',
              }
            ],
          },
          {
            title: 'Parcerias',
            items: [
              {
                label: 'Linkedln Bosch Brasil',
                href: 'https://www.linkedin.com/company/boschbrasil/?originalSubdomain=br',
              },
              {
                label: 'Linkedln Senai Roberto Mange',
                href: 'https://github.com/facebook/docusaurus',
              },
            ],
          },
        ],
        copyright: ` © 2026 Avex. Todos os direitos reservados.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
