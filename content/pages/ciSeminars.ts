import type { Block, PageContent } from './types';
import { CI_BASE, CI_CHANNELS } from './capitalAndInnovation';
import { seminarSessions } from './ciSeminarSessions';

/**
 * The Stanford LP Seminar Series, Fall 2026. Rebuilt inside the site from the series site the user
 * pointed to (stanford-seminars.vercel.app, read 2026-12-17).
 */
const INVITE = 'mailto:rasouli@umich.edu?subject=Stanford%20LP%20Seminar%20Series';

const sessionBlocks: Block[] = seminarSessions.map((s) => ({
  type: 'compare',
  id: `session-${s.n}`,
  name: `Session ${s.n}`,
  what: s.date,
  title: `Session ${s.n} · ${s.date.replace(/, 2026$/, '')}`,
  highlight: 'none',
  columns: ['Title', 'Organization', 'City', 'LP type'],
  rows: s.people.map(([name, ...cells]) => ({ label: name, cells })),
}));

export const ciSeminars: PageContent = {
  route: `${CI_BASE}/lp-seminars`,
  seo: {
    title: 'Stanford LP Seminar Series · Fall 2026',
    description:
      'Eleven curated conversations with leading LPs and allocators on how they evaluate managers, build portfolios and make investment decisions. Stanford University, September to November 2026.',
  },
  hero: {
    name: 'Stanford LP Seminar Series',
    what: 'Fall 2026 · Stanford University · By invitation',
    title: 'How the world’s leading allocators think about capital.',
    subhead:
      'Eleven curated conversations with leading LPs and allocators on how they evaluate managers, build portfolios and make investment decisions.',
    actions: [
      { label: 'Request an invitation', href: INVITE, variant: 'primary' },
      { label: 'Watch on YouTube', href: CI_CHANNELS.youtube, variant: 'secondary' },
    ],
  },
  blocks: [
    {
      type: 'cards',
      id: 'overview',
      name: 'Overview',
      what: 'The Fall 2026 season at a glance',
      title: 'Eleven panels, sixty-five allocators.',
      columns: 3,
      items: [
        { tag: 'Panels', title: '11', copy: 'September through November 2026' },
        { tag: 'Allocators', title: '65', copy: 'Pensions, endowments, foundations, family offices and sovereign-linked investors' },
        { tag: 'Access', title: 'By invitation', copy: 'Chatham House Rule' },
        { tag: 'Venue', title: 'Stanford University campus', copy: 'Stanford, California' },
        { tag: 'Schedule', title: '6:00 – 9:00 PM PT', copy: 'Panel followed by a private dinner' },
        { tag: 'Watch and listen', title: 'Recordings and podcast', copy: 'Conversations from the series on YouTube and Spotify', href: CI_CHANNELS.youtube },
      ],
    },
    {
      type: 'cards',
      id: 'organizers',
      name: 'Organizers',
      what: 'Who runs the series',
      title: 'Organized by AIx2 with Stanford alumni and builders.',
      columns: 3,
      items: [
        { tag: 'AIx2', title: 'Mohammad Rasouli, CEO', copy: 'AIx2, AI transformation for your portfolio companies, with an investor’s lens.', href: '/' },
        { tag: 'Stanford GSB VC Alumni Chapter', title: 'Jing Kuang, Founder', copy: 'Stanford Business Venture Capital Alumni Chapter.' },
        { tag: 'Stanford xBuilders', title: 'Kun Peng, Founder', copy: 'Stanford xBuilders.' },
      ],
    },
    ...sessionBlocks,
    {
      type: 'cta',
      id: 'attend',
      name: 'Attend',
      what: 'Participation is by invitation',
      title: 'Request consideration.',
      subhead:
        'Seating is reserved for chief investment officers and senior allocators at institutional pools of capital. To request consideration, contact the program office with your institution and mandate.',
      actions: [
        { label: 'Request an invitation', href: INVITE, variant: 'primary' },
        { label: 'The April 2027 conference', href: `${CI_BASE}/conference`, variant: 'secondary' },
      ],
    },
  ],
};
