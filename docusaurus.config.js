// @ts-check
const { themes } = require('prism-react-renderer');

// Pull request previews are published under previews/pr-<number>/ on the
// main site (see .github/workflows/pr-preview.yml), so the base URL has to
// include that folder for the preview's links and assets to resolve.
const isPR = process.env.IS_PR_BUILD === 'true';
const baseUrl = isPR
  ? `/tech-writing-portfolio/previews/pr-${process.env.PR_NUMBER}/`
  : '/tech-writing-portfolio/';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Ina Ciobanu | Senior Technical Writer',
  tagline: 'Clear documentation for complex products – APIs, developer tools, and beyond.',
  favicon: 'img/favicon.png',

  // Update this to your GitHub Pages URL once deployed
  url: 'https://inaciobanu.github.io',
  baseUrl: baseUrl,

  organizationName: 'inaciobanu',
  projectName: 'tech-writing-portfolio',
  trailingSlash: false,

  onBrokenLinks: 'throw',

  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },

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
          sidebarPath: require.resolve('./sidebars.js'),
          routeBasePath: 'docs',
          showLastUpdateTime: true,
          docItemComponent: '@theme/ApiItem',
        },
        blog: false, // Portfolio doesn't need a blog
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
        sitemap: {
          lastmod: 'date',
          changefreq: null,
          priority: null,
        },
      }),
    ],
  ],

  plugins: [
    // The OpenAPI theme's code-sample generator (postman-code-generators)
    // imports Node's `path` module, which webpack 5 no longer polyfills
    // for the browser bundle by default.
    function polyfillNodePathForOpenApi() {
      return {
        name: 'polyfill-node-path-for-openapi',
        configureWebpack() {
          return {
            resolve: {
              fallback: {
                path: require.resolve('path-browserify'),
              },
            },
          };
        },
      };
    },
    [
      'docusaurus-plugin-llms',
      {
        // Zero-config other than the site metadata: writes /llms.txt and
        // /llms-full.txt, plus a raw .md file per page, as part of this
        // same production build – so the agent-facing surface comes from
        // the same source as the human one, gated by the same link check.
        title: 'Ina Ciobanu | Senior Technical Writer',
        description:
          'Portfolio of API documentation, developer guides, user manuals, and documentation-governance case studies.',
        generateMarkdownFiles: true,
      },
    ],
    [
      'docusaurus-plugin-openapi-docs',
      {
        id: 'openapi',
        docsPluginId: 'default',
        config: {
          payflow: {
            specPath: 'openapi/payflow.yaml',
            outputDir: 'docs/api/reference',
            sidebarOptions: {
              groupPathsBy: 'tag',
            },
          },
        },
      },
    ],
  ],

  scripts: [
    { src: `${baseUrl}js/glossary.js`, defer: true },
  ],

  // Keep search engines away from preview builds.
  headTags: isPR ? [{ tagName: 'meta', attributes: { name: 'robots', content: 'noindex, nofollow' } }] : [],

  themes: [
    'docusaurus-theme-openapi-docs',
    '@docusaurus/theme-mermaid',
    [
      // Offline full-text search, built into the static bundle at build
      // time, so it works on GitHub Pages with no external service.
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        indexBlog: false,
        docsRouteBasePath: '/docs',
        highlightSearchTermsOnTargetPage: true,
      },
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/og-image.png',
      metadata: [
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
      navbar: {
        title: 'Home',
        logo: {
          alt: 'Portfolio Logo',
          src: 'img/logo.svg',
        },
        items: [
          {
            type: 'dropdown',
            position: 'left',
            label: 'About',
            className: 'navbarMegaMenu',
            items: [
              { label: 'About me', to: '/docs/about/intro' },
              { label: 'Experience', to: '/docs/about/experience' },
              { label: 'Education', to: '/docs/about/education' },
              { label: 'Testimonials', to: '/docs/about/testimonials' },
            ],
          },
          {
            type: 'dropdown',
            position: 'left',
            label: 'API docs',
            className: 'navbarMegaMenu',
            items: [
              { label: 'API overview', to: '/docs/api/intro' },
              { label: 'Authentication', to: '/docs/api/authentication' },
              { label: 'API reference', to: '/docs/api/reference/payflow-api' },
              { label: 'Error codes', to: '/docs/api/errors' },
              { label: 'Rate limits', to: '/docs/api/rate-limits' },
              { label: 'Changelog', to: '/docs/api/changelog' },
              { label: 'Connect API sample', to: '/docs/api/connect-api-sample' },
            ],
          },
          {
            type: 'dropdown',
            position: 'left',
            label: 'Developer guides',
            className: 'navbarMegaMenu',
            items: [
              { label: 'Guides overview', to: '/docs/guides/intro' },
              { label: 'Quickstart', to: '/docs/guides/quickstart' },
              { label: 'Integration', to: '/docs/guides/integration' },
              { label: 'Best practices', to: '/docs/guides/best-practices' },
              { label: 'Code in docs style guide', to: '/docs/guides/code-in-docs' },
            ],
          },
          {
            type: 'dropdown',
            position: 'left',
            label: 'User manuals',
            className: 'navbarMegaMenu',
            items: [
              { label: 'Manuals overview', to: '/docs/manuals/intro' },
              { label: 'Getting started', to: '/docs/manuals/getting-started' },
              { label: 'Dashboard', to: '/docs/manuals/dashboard' },
              { label: 'Troubleshooting', to: '/docs/manuals/troubleshooting' },
            ],
          },
          {
            type: 'dropdown',
            position: 'left',
            label: 'Process & governance',
            className: 'navbarMegaMenu',
            items: [
              { label: 'Overview', to: '/docs/process-governance/intro' },
              { label: 'Documentation audit', to: '/docs/process-governance/audit' },
              { label: 'Information structure', to: '/docs/process-governance/structure' },
              { label: 'SOP template', to: '/docs/process-governance/template-sop' },
              { label: 'Ownership & review model', to: '/docs/process-governance/governance' },
              { label: 'Process improvement', to: '/docs/process-governance/process-improvement' },
              { label: 'Confluence build', to: '/docs/process-governance/confluence-build' },
              { label: 'Roadmap', to: '/docs/process-governance/roadmap' },
            ],
          },
          {
            type: 'dropdown',
            position: 'left',
            label: 'FM operations',
            className: 'navbarMegaMenu',
            items: [
              { label: 'Case study overview', to: '/docs/fm-operations', activeBaseRegex: '^/docs/fm-operations/?$' },
              { label: 'Documentation strategy', to: '/docs/fm-operations/documentation-strategy' },
              { label: 'PPM procedure sample', to: '/docs/fm-operations/ppm-procedure' },
            ],
          },
          {
            label: 'Glossary',
            to: '/docs/glossary',
            position: 'left',
          },
          {
            label: 'How I build this site',
            to: '/docs/meta/building-this-site',
            position: 'left',
          },
          {
            href: 'https://github.com/inaciobanu/tech-writing-portfolio',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Portfolio',
            items: [
              { label: 'About me', to: '/docs/about/intro' },
              { label: 'API documentation', to: '/docs/api/intro' },
              { label: 'Developer guides', to: '/docs/guides/intro' },
              { label: 'User manuals', to: '/docs/manuals/intro' },
              { label: 'Process & governance', to: '/docs/process-governance/intro' },
              { label: 'FM operations', to: '/docs/fm-operations' },
              { label: 'Glossary', to: '/docs/glossary' },
              { label: 'How I build this site', to: '/docs/meta/building-this-site' },
            ],
          },
          {
            title: 'Connect',
            items: [
              { label: 'LinkedIn', href: 'https://www.linkedin.com/in/inaciobanu' },
              { label: 'Email', href: 'mailto:inatechwriter@gmail.com' },
              { label: 'Medium', href: 'https://medium.com/@ina_ciobanu' },
              { label: 'GitHub', href: 'https://github.com/inaciobanu' },
              { label: 'X', href: 'https://x.com/ina_ciobanu' },
              { label: 'Codecademy', href: 'https://www.codecademy.com/profiles/inaciobanu' },
              { label: 'WithinLondon blog', href: 'https://www.withinlondon.com/blog' },
            ],
          },
        ],
        copyright: `© ${new Date().getFullYear()} Ina Ciobanu. Built with Docusaurus.`,
      },
      prism: {
        theme: themes.github,
        darkTheme: themes.dracula,
        additionalLanguages: ['bash', 'json', 'yaml', 'python'],
      },
      colorMode: {
        defaultMode: 'light',
        disableSwitch: false,
        respectPrefersColorScheme: true,
      },
      mermaid: {
        theme: { light: 'neutral', dark: 'dark' },
      },
    }),
};

module.exports = config;
