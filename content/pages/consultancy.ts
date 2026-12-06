import type { PageContent } from './types';

/**
 * Consultancy (user, 2026-11-13): AIx2 is also a full consultancy, for strategy design, transformation
 * (including AI transformation) and implementation, beyond the software. Atlas stays the main way in;
 * this page says that when a client needs more, the same team designs and delivers it.
 * Credentials: P-03, P-04, P-11 and the user's statements USR-11 to USR-13 (docs/facts.md). New copy: CC-82.
 * Never name McKinsey as a partner or a comparison (SS Partners); a team member's own history is allowed.
 */
export const consultancy: PageContent = {
  route: '/consultancy',
  seo: {
    title: 'AIx2 · Consultancy: strategy, transformation and AI transformation',
    description:
      'When you need more than software, AIx2 designs your strategy and your transformation, including AI transformation, and stays with you through implementation. Senior consultants and PhD engineers, from your own data.',
  },
  hero: {
    name: 'Consultancy',
    what: 'Strategy and transformation, beyond the software',
    title: 'From strategy to the shop floor.',
    subhead:
      'When you need more than software, we are your consultancy. Our strategy consultants and PhD engineers design the strategy and the transformation, including AI transformation, then stay with you through implementation until it holds.',
    actions: [
      { label: 'Book a 30-minute call', href: 'https://calendar.app.google/NFXFr2FhHQkvWNMM6', variant: 'primary' },
      { label: 'How an engagement runs', href: '/consultancy#engagement', variant: 'text' },
    ],
  },
  blocks: [
    {
      type: 'cards',
      id: 'services',
      name: 'What we do',
      what: 'Six services, from the boardroom to the floor',
      title: 'One team for the whole transformation.',
      body: 'Take one service or all of them. Each one stands on the same evidence: how your company really runs, read from its own systems.',
      columns: 3,
      items: [
        { tag: 'Strategy', title: 'Strategy design', copy: 'Where to play and how to win, set against how the company really runs. A strategy your leaders sign and your data can track.', href: '/companies/strategy' },
        { tag: 'AI', title: 'AI transformation', copy: 'The AI moves worth funding, the data and controls they need, and the build, in an order your operations can carry.', href: '/companies/ai-readiness' },
        { tag: 'Organization', title: 'Operating model and organization', copy: 'Structures, roles, decision rights and governance, designed around the work as it is really done.' },
        { tag: 'Operations', title: 'Process and data-governance redesign', copy: 'The optimal processes and data flows, measured against best practice, gap by gap.', href: '/companies/optimal-design' },
        { tag: 'Delivery', title: 'Implementation and transformation office', copy: 'We run the program with your teams: owners, milestones, and a live check on every case that the change holds.', href: '/companies/monitoring' },
        { tag: 'Investors', title: 'Operational diligence and value creation', copy: 'Before you price a company, how it really runs. After you own it, the plan that lifts its value, and the people to deliver it.', href: '/investors' },
      ],
    },
    {
      type: 'steps',
      id: 'engagement',
      name: 'How an engagement runs',
      what: 'Four phases, each one can run on its own',
      title: 'Designed with you. Delivered with you.',
      items: [
        { n: '01', title: 'Strategy design', copy: 'Ambition, priorities and the case for change, agreed with your leadership and tied to measures your systems already hold.', tag: 'A strategy your board signs' },
        { n: '02', title: 'Evidence from your data', copy: 'Atlas reads your systems: Collecting Data, Mapping Processes and Data Flow, and Gap Analysis, from the Five Step Method.', tag: 'The company as built' },
        { n: '03', title: 'Transformation design', copy: 'Optimal Design of processes, organization, data and AI, sequenced into a roadmap with a value and an owner for each move.', tag: 'Roadmap and business case' },
        { n: '04', title: 'Implementation', copy: 'A transformation office inside your organization, with Implementation Live Assurance on every case until the change holds.', tag: 'Results that hold' },
      ],
      line: 'Most clients start with one process in Atlas, then bring us in for the rest.',
    },
    {
      type: 'compare',
      id: 'two-ways',
      name: 'Two ways to work with us',
      what: 'Atlas on its own, or the full consultancy',
      title: 'Start with Atlas. Add the consultancy when you need it.',
      columns: ['Atlas, software-led', 'Consultancy, full service'],
      rows: [
        { label: 'You start with', cells: ['One process, in one week', 'A strategic question your leadership owns'] },
        { label: 'Who does the work', cells: ['Atlas, with our forward-deployed engineers', 'Senior strategy consultants and PhD engineers, inside your teams'] },
        { label: 'What you get', cells: ['The company as built, its gaps and the optimal design', 'The strategy, the transformation design and an implementation that is run, not handed over'] },
        { label: 'Best when', cells: ['You want to see how you really run, fast', 'You need one partner from the boardroom to the shop floor'] },
      ],
      footnote: 'Atlas runs under every consultancy engagement, so each recommendation traces back to your own data.',
    },
    {
      type: 'list',
      id: 'why-us',
      name: 'Why AIx2',
      what: 'What a classic strategy project does not give you',
      title: 'Top-tier strategy rigor, with engineers in the room.',
      style: 'check',
      items: [
        'Evidence from your systems, not opinions from interviews',
        'The same team designs the change and builds it',
        'Every recommendation comes with its value, its owner and its source',
        'We stay until the change holds, checked live on every case',
        'Your data stays inside your walls, on-premise if you need it',
      ],
    },
    {
      type: 'cta',
      id: 'next-step',
      name: 'Next step',
      what: 'Tell us the question you need answered',
      title: 'Bring us the strategic question.',
      subhead: 'In one call we’ll tell you whether it needs Atlas, our consultants, or both.',
      actions: [
        { label: 'Book a 30-minute call', href: 'https://calendar.app.google/NFXFr2FhHQkvWNMM6', variant: 'primary' },
        { label: 'Ask about consultancy', href: '/contact?topic=consultancy', variant: 'secondary' },
      ],
    },
  ],
};

/** The credentials band under the hero: who the client works with. Facts in each item. */
export const consultancyCredentials = {
  id: 'who-you-work-with',
  name: 'Who you work with',
  what: 'The people behind every engagement',
  title: 'We have designed transformation at McKinsey. Now we engineer it.',
  line: 'You are talking to PhD engineers and strategy consultants: people who publish at the best AI conferences, speak from Stanford, and have built at large technology companies.',
  items: [
    { figure: 'McKinsey', text: 'Our team designed AI-led transformation at McKinsey, from the New York office.', facts: ['P-03', 'P-11'] },
    { figure: 'About 20', text: 'large funds and companies where our team rolled that transformation out.', facts: ['USR-11'] },
    { figure: 'NeurIPS', text: 'and other top AI conferences, where our PhD engineers publish their research.', facts: ['USR-12', 'P-05'] },
    { figure: 'Stanford', text: 'where we speak from: AI research, and the Stanford AI & Investment Series we co-host.', facts: ['USR-13', 'S-01'] },
  ],
  footer: 'And engineering from large technology companies, Microsoft among them.',
  footerFacts: ['P-04', 'P-11'],
};

/** The drawing beside the hero: the engagement arc over the Atlas evidence band. */
export const consultancyArc = {
  guide: 'Reading the drawing: the line is the engagement, from strategy to results. The band beneath is Atlas, the evidence every step stands on.',
  phases: ['Strategy design', 'Evidence from your data', 'Transformation design', 'Implementation'],
  end: 'Results that hold',
  band: 'Atlas · your company as built',
  who: 'Consultants and PhD engineers',
  alt: 'A rising line through four phases, strategy design, evidence from your data, transformation design and implementation, ending in results that hold. Each phase is linked by a dotted line to a band beneath labelled Atlas, your company as built.',
};
