import type { PageContent } from './types';

/**
 * Capital and Innovation. Served at /capital-and-innovation and, once the domain is added to the
 * hosting project, at https://capitalandinnovation.aix2.ai (rewrite in next.config.ts).
 * Shell only: the copy is still to come from the site owner, so every string is a placeholder.
 */
export const capitalAndInnovation: PageContent = {
  route: '/capital-and-innovation',
  seo: {
    title: 'AIx2 · Capital and Innovation',
    description: '[Page description to come.]',
  },
  hero: {
    name: 'Capital and Innovation',
    what: '[Short label to come]',
    title: '[Page title to come.]',
    subhead: '[Subhead to come.]',
  },
  blocks: [
    {
      type: 'prose',
      id: 'intro',
      name: 'Overview',
      what: '[Section label to come]',
      title: '[Section title to come]',
      paragraphs: ['[Content for this page to come.]'],
    },
  ],
};
