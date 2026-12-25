// Derived from openapi/payflow.yaml by `npm run gen-api-docs` (see
// scripts/build-api-sidebar.js), so a new endpoint in the spec can't end up
// orphaned (unlinked from the sidebar) the way a hand-maintained list
// could. Runs automatically before `start`/`build` (see package.json
// "prestart"/"prebuild"); run `npm run gen-api-docs` manually first if
// requiring it below fails.
let apiReferenceItems;
try {
  apiReferenceItems = require('./docs/api/reference/sidebar.generated.js').filter(
    (item) => item.type === 'category'
  );
} catch (err) {
  throw new Error(
    'docs/api/reference/sidebar.generated.js is missing or unreadable. Run ' +
      '`npm run gen-api-docs` to generate the API reference pages and sidebar ' +
      `from openapi/payflow.yaml before building. (${err.message})`
  );
}

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  aboutSidebar: [
    {
      type: 'category',
      label: 'About me',
      items: [
        'about/intro',
        'about/experience',
        'about/education',
        'about/testimonials',
      ],
    },
  ],
  apiSidebar: [
    {
      type: 'category',
      label: 'API documentation',
      items: [
        'api/intro',
        'api/authentication',
        {
          type: 'category',
          label: 'API reference',
          link: { type: 'doc', id: 'api/reference/payflow-api' },
          items: apiReferenceItems,
        },
        'api/errors',
        'api/rate-limits',
        'api/changelog',
        'api/rotko-sample',
        'api/connect-api-sample',
      ],
    },
  ],
  guidesSidebar: [
    {
      type: 'category',
      label: 'Developer guides',
      items: [
        'guides/intro',
        'guides/quickstart',
        'guides/integration',
        'guides/best-practices',
        'guides/code-in-docs',
      ],
    },
  ],
  manualsSidebar: [
    {
      type: 'category',
      label: 'User manuals',
      items: [
        'manuals/intro',
        'manuals/getting-started',
        'manuals/dashboard',
        'manuals/troubleshooting',
      ],
    },
  ],
  processGovernanceSidebar: [
    {
      type: 'category',
      label: 'Process & governance',
      items: [
        'process-governance/intro',
        'process-governance/audit',
        'process-governance/structure',
        'process-governance/template-sop',
        'process-governance/governance',
        'process-governance/process-improvement',
        'process-governance/confluence-build',
        'process-governance/roadmap',
      ],
    },
  ],
  fmOperationsSidebar: [
    {
      type: 'category',
      label: 'FM operations sample',
      items: [
        'fm-operations/fm-intro',
        'fm-operations/documentation-strategy',
        'fm-operations/ppm-procedure',
      ],
    },
  ],
  glossarySidebar: ['glossary', 'glossary/glossary-intro'],
  metaSidebar: ['meta/building-this-site'],
};

module.exports = sidebars;
