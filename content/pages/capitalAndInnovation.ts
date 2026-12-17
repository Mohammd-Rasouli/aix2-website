import type { PageContent } from './types';

/**
 * Capital and Innovation: the hub of the Stanford Capital and Innovation Series. Served at
 * /capital-and-innovation and at the root of https://capitalandinnovation.aix2.ai (rewrite in
 * next.config.ts). Copy from the user (2026-12-17); figures from the user's conference and
 * sponsorship pages (as of December 16, 2026).
 */
export const CI_BASE = '/capital-and-innovation';
export const CI_INVITE_FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSfnlB27SOzRJ9bpShnFgkhImAl_L0CAXYVZxRPwJJtTw5QqmA/viewform';
export const CI_SPONSOR_FORM = 'https://docs.google.com/forms/d/e/1FAIpQLScSosbLxUXFeh190L6n3qtd2IrA7grJMEyV8beXVGn8pCIooA/viewform';
export const CI_CHANNELS = {
  youtube: 'https://www.youtube.com/@StanfordCapitalAndInnovation',
  spotify: 'https://open.spotify.com/show/4I6RSYkaq97g8NbQVyQAMo',
  apple: 'https://podcasts.apple.com/us/podcast/stanford-capital-and-innovation/id6846445226',
  substack: 'https://substack.com/@stanfordcapitalandinnovation',
};

export const capitalAndInnovation: PageContent = {
  route: CI_BASE,
  seo: {
    title: 'Stanford Capital and Innovation Series · AIx2',
    description:
      'Insight into the global industry and capital behind AI and innovation, and how the dynamics shift across investors, LPs, GPs, operators and leading AI researchers.',
  },
  hero: {
    name: 'Capital and Innovation',
    what: 'The Stanford Capital and Innovation Series',
    title: 'Where capital meets the frontier of AI.',
    subhead:
      'We provide insight into the global industry and capital behind AI and innovation, and into how the dynamics are changing across investors, LPs, GPs, operators and the top AI researchers.',
    actions: [
      { label: 'The April 2027 conference', href: `${CI_BASE}/conference`, variant: 'primary' },
      { label: 'Stanford LP Seminars', href: `${CI_BASE}/lp-seminars`, variant: 'secondary' },
    ],
  },
  blocks: [
    {
      type: 'prose',
      id: 'about',
      name: 'About the series',
      what: 'Why we convene capital and innovation',
      title: 'One room for the people who fund, build and invent AI.',
      paragraphs: [
        'Artificial intelligence is reshaping both what gets built and how it is financed. Capital now moves between public and private markets, across borders and along the whole chain from limited partners to the companies they back, faster than at any time in a generation.',
        'The Stanford Capital and Innovation Series brings together the people at each link of that chain: the institutional investors and LPs who allocate capital, the GPs who deploy it, the operators and pre-IPO executives who put it to work, and the AI researchers advancing the technology underneath. We study how their incentives, timelines and decisions shape one another, and where those dynamics are shifting.',
        'The series runs as invitation-only seminars at Stanford, an annual conference, and a podcast and article series open to everyone.',
      ],
    },
    {
      type: 'cards',
      id: 'conference',
      name: 'Conference',
      what: 'April 1, 2027 at Stanford University',
      title: 'Capital & Innovation Conference at Stanford',
      body: 'The AI IPO wave and LP portfolios, from top allocators, pre-IPO executives and AI researchers. Satellite gatherings on March 31 and April 2.',
      columns: 2,
      items: [
        {
          tag: 'April 1, 2027',
          title: 'The conference',
          copy: 'Who is speaking and attending, the program, and how to request an invitation.',
          href: `${CI_BASE}/conference`,
        },
        {
          tag: 'Sponsorship',
          title: 'Sponsor the conference',
          copy: 'Four packages with fixed prices and limited places. Sponsorship closes January 30, 2027.',
          href: `${CI_BASE}/sponsorship`,
        },
      ],
    },
    {
      type: 'cards',
      id: 'lp-seminars',
      name: 'Seminars',
      what: 'Fall 2026 at Stanford',
      title: 'The Stanford LP Seminar Series',
      body: 'How the world’s leading allocators think about capital: eleven curated panels with leading LPs and allocators on how they evaluate managers, build portfolios and make investment decisions.',
      columns: 2,
      items: [
        {
          tag: 'Fall 2026 · 11 panels · 65 allocators',
          title: 'See the program',
          copy: 'Every session, with each allocator’s title, institution, city and type of LP.',
          href: `${CI_BASE}/lp-seminars`,
        },
      ],
    },
    {
      type: 'stats',
      id: 'record',
      name: 'Track record',
      what: 'The seminar series so far',
      title: 'Built on 19 seminars with leading allocators.',
      items: [
        { figure: '$540B+', text: 'in assets represented on stage', source: 'AIx2 series record, December 2026', facts: [] },
        { figure: '87', text: 'speakers from 13 countries, 78% of whom traveled to join us', source: 'AIx2 series record, December 2026', facts: [] },
        { figure: '7,100+', text: 'registrations', source: 'AIx2 series record, December 2026', facts: [] },
        { figure: '150–300', text: 'attendees per session', source: 'AIx2 series record, December 2026', facts: [] },
      ],
    },
    {
      type: 'cards',
      id: 'listen-and-read',
      name: 'Podcasts and articles',
      what: 'Watch, listen and read',
      title: 'The conversations, open to everyone.',
      body: 'Recordings of the seminars, the podcast and our articles on capital and innovation.',
      columns: 4,
      items: [
        { tag: 'Video', title: 'YouTube', copy: 'Watch the seminars and conversations.', href: CI_CHANNELS.youtube },
        { tag: 'Podcast', title: 'Spotify', copy: 'Listen to the Stanford Capital and Innovation podcast.', href: CI_CHANNELS.spotify },
        { tag: 'Podcast', title: 'Apple Podcasts', copy: 'Subscribe on Apple Podcasts.', href: CI_CHANNELS.apple },
        { tag: 'Articles', title: 'Substack', copy: 'Read our articles and session write-ups.', href: CI_CHANNELS.substack },
      ],
    },
    {
      type: 'cta',
      id: 'join',
      name: 'Join us',
      what: 'Attend, speak or sponsor',
      title: 'Join the conversation at Stanford.',
      subhead: 'Seats are limited. Tell us whether you would like to attend, speak or suggest a satellite gathering.',
      actions: [
        { label: 'Request an invitation', href: CI_INVITE_FORM, variant: 'primary' },
        { label: 'Become a sponsor', href: `${CI_BASE}/sponsorship`, variant: 'secondary' },
      ],
    },
  ],
};
