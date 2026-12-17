import type { PageContent } from './types';
import { CI_BASE, CI_CHANNELS, CI_INVITE_FORM } from './capitalAndInnovation';

/**
 * Capital & Innovation Conference, April 1, 2027. Rebuilt inside the site from the user's own
 * conference page (claude.ai artifact, as of December 16, 2026). Names, titles and institutions
 * are as the user published them.
 */
const speakers: [string, string, string][] = [
  ['Seyonne Kang', 'Partner', 'StepStone Group'],
  ['Joe Marenda', 'Head of Hedge Fund Research & Digital Assets Investing', 'Cambridge Associates'],
  ['Timothy Donohue', 'Chief Investment Officer', 'Kamehameha Schools'],
  ['Mark Baumgartner', 'Chief Executive Officer & Chief Investment Officer', 'University of Florida Investment Corporation (UFICO)'],
  ['Mitesh Agrawal', 'Chief Executive Officer', 'Positron AI'],
  ['Matthew Werner', 'Senior Managing Director of Investments', 'Emory Investment Management'],
  ['Sandip Bhatt', 'Chief Investment Officer', 'DAMAC Group'],
  ['Piotr Dmuchowski', 'Chief Executive Officer', 'PFR TFI (Polish Development Fund Group)'],
  ['Govind Shivkumar', 'Director of Investments', 'Omidyar Network'],
  ['Elmer Huh', 'Chief Investment Officer', 'M.J. Murdock Charitable Trust'],
  ['Dr. Ahmed Mansour', 'Group Chief Executive Officer', 'Khalidia (Private Department of H.E. Sheikh Mohamed Bin Khalid Al Nahyan)'],
  ['Richard Stensrud', 'Former Executive Director', 'School Employees Retirement System of Ohio (SERS)'],
  ['Naif Alasloom', 'Vice President, Venture Capital Lead', 'Arab Invest (Aivest)'],
  ['Julia Maltby', 'Principal, Venture Capital', 'Fengate Asset Management'],
  ['Sean Warrington', 'Partner & Head of Private Investments', 'Gresham Partners'],
  ['Brendon Reay', 'Managing Director of Investments', 'Bush Foundation'],
  ['William E. Hallett', 'Managing Director (retired)', 'The Hillman Company'],
  ['Anurag Chandra', 'Former Trustee & Investment Committee Chair', 'San Jose Federated City Employees’ Retirement System'],
  ['Erik Wijnbladh', 'Executive Director, Venture Capital Investments', 'Rettig'],
  ['Sara Wallin', 'Chief Executive Officer', 'Chalmers University of Technology Foundation'],
  ['Hany Emad', 'Director; Lead, Venture Capital & Fund of Funds Program', 'Micro, Small and Medium Enterprise Development Agency (MSMEDA)'],
  ['Ben Stoddard', 'Managing Partner', 'HRK Group (also oversees HRK Foundation)'],
  ['Paul E. Dumars, Jr.', 'Chief Financial Officer & Chief Operating Officer', 'Congressional Black Caucus Foundation'],
  ['Manuel Ramírez Arreola', 'Chief Investment Officer', 'Corporación Finestra'],
  ['David Treviño', 'Managing Partner', 'Twee Capital / Zinco Capital Family Office'],
  ['Carman Chan', 'Founder & Managing Partner', 'Click Ventures'],
  ['Katherine Hill Ritchie', 'Founder & Chief Executive Officer', 'Private Capital Investments, LLC'],
  ['Jenni Risku', 'Impact Partner, Director (Singapore)', 'Click Ventures'],
  ['Daniel Sánchez', 'Alternative Investments Specialist; Investment Committee Member', 'Axxets Wealth Management'],
  ['Danye Wang', 'Founder & Managing Partner', 'UniGlobe Capital'],
  ['Alexandre Andreani', 'Chief Investment Officer', 'Andreani & Associés'],
];

const attending: [string, string, string][] = [
  ['Michael Barry', 'Chief Investment Officer', 'Johns Hopkins University Endowment'],
  ['Justin Young', 'Director of Investments', 'Multilateral Endowment Management Company (MEMCO)'],
];

const person = ([name, title, org]: [string, string, string]) => ({ title: name, tag: org, copy: title });
const SOURCE = 'Confirmed as of December 16, 2026';

export const ciConference: PageContent = {
  route: `${CI_BASE}/conference`,
  seo: {
    title: 'Capital & Innovation Conference at Stanford · April 1, 2027',
    description:
      'The AI IPO wave and LP portfolios, from top allocators, pre-IPO executives and AI researchers. April 1, 2027, Stanford University, with satellite gatherings on March 31 and April 2.',
  },
  hero: {
    name: 'Capital & Innovation Conference',
    what: 'April 1, 2027 · Stanford University · By invitation',
    title: 'The AI IPO wave and LP portfolios.',
    subhead:
      'From top allocators, pre-IPO executives and AI researchers. The main conference is on Thursday, April 1, 2027 at Stanford University, with satellite social gatherings on March 31 and April 2. Seats are limited.',
    actions: [
      { label: 'Request an invitation', href: CI_INVITE_FORM, variant: 'primary' },
      { label: 'Become a sponsor', href: `${CI_BASE}/sponsorship`, variant: 'secondary' },
    ],
  },
  blocks: [
    {
      type: 'stats',
      id: 'so-far',
      name: 'Who is coming',
      what: 'Speakers and guests confirmed so far',
      title: 'We have only just begun inviting, and the list is growing.',
      items: [
        { figure: '33', text: 'people so far: 31 speaking, 2 attending', source: SOURCE, facts: [] },
        { figure: '11', text: 'countries represented', source: SOURCE, facts: [] },
        {
          figure: '$700B+',
          text: 'in published assets at their institutions',
          source: 'Latest published figures for 16 of the 32 institutions, including some where speakers formerly served',
          facts: [],
        },
        { figure: '5th', text: 'average generation of the family offices', source: 'The four single-family offices whose history is public', facts: [] },
      ],
    },
    {
      type: 'compare',
      id: 'institutions',
      name: 'Institutions',
      what: 'Speakers and attendees by type of institution',
      title: 'From the United States to Singapore.',
      body: 'Organizations in the United States, Canada, Mexico, Switzerland, Finland, Sweden, Poland, Egypt, Saudi Arabia, the United Arab Emirates and Singapore.',
      highlight: 'none',
      columns: ['People'],
      rows: [
        { label: 'Family offices and private groups', cells: ['12'] },
        { label: 'Endowments and foundations', cells: ['10'] },
        { label: 'Asset managers and advisers', cells: ['5'] },
        { label: 'Sovereign and public institutions', cells: ['3'] },
        { label: 'Pension funds', cells: ['2'] },
        { label: 'AI and pre-IPO companies', cells: ['1'] },
      ],
    },
    {
      type: 'cards',
      id: 'speakers',
      name: 'Speaking',
      what: 'Confirmed speakers',
      title: 'Who is speaking.',
      columns: 3,
      items: speakers.map(person),
      note: 'We are still inviting allocators, pre-IPO executives and AI researchers to speak and attend.',
    },
    {
      type: 'cards',
      id: 'attending',
      name: 'Attending',
      what: 'Confirmed guests',
      title: 'Who is attending.',
      columns: 2,
      items: attending.map(person),
    },
    {
      type: 'list',
      id: 'media',
      name: 'Media',
      what: 'Journalists attending so far',
      title: 'Media attending.',
      style: 'bullet',
      items: ['The Wall Street Journal', 'The New York Times'],
    },
    {
      type: 'cards',
      id: 'themes',
      name: 'The room',
      what: 'Three groups at the center of the AI IPO wave',
      title: 'A curated room with limited seats.',
      body: 'Speakers are invited personally, and seats are limited to keep the discussion substantive. One focused day brings together three groups.',
      columns: 3,
      items: [
        { title: 'Institutional investors and capital allocators', copy: 'The people responsible for LP portfolios, weighing what new AI listings mean for them.' },
        { title: 'Pre-IPO company executives', copy: 'The leaders taking their companies toward the public markets.' },
        { title: 'AI researchers and innovators', copy: 'The people advancing the technology those companies are built on.' },
      ],
    },
    {
      type: 'timeline',
      id: 'program',
      name: 'Program',
      what: 'Three days, one main conference',
      title: 'Main conference on April 1, with social gatherings before and after.',
      body: 'The full agenda and the list of satellite social gatherings will be announced later.',
      items: [
        { when: 'March 31 · Wednesday, optional', title: 'Satellite social gatherings', copy: 'Ad hoc gatherings proposed by speakers and guests.' },
        {
          when: 'April 1 · Thursday, at Stanford University',
          title: 'Main conference',
          copy: 'A focused, one-day gathering for discussion and exchange among institutional investors, company leaders, researchers and the broader Stanford and Bay Area community.',
        },
        { when: 'April 2 · Friday, optional', title: 'Satellite social gatherings', copy: 'More ad hoc gatherings, to continue the conversation.' },
      ],
    },
    {
      type: 'prose',
      id: 'satellite',
      name: 'Satellite gatherings',
      what: 'Smaller, more personal settings',
      title: 'Suggest a gathering of your own.',
      paragraphs: [
        'The gatherings are ad hoc. Speakers propose them to meet the Stanford and Bay Area community in a smaller, more personal setting than the main conference.',
        'You can suggest one too: a coffee, a dinner, a hike or another idea of your own. We can help organize it and circulate invitations to our community, and the host approves who attends.',
      ],
    },
    {
      type: 'cards',
      id: 'watch',
      name: 'Previous seminars',
      what: 'Where the conference comes from',
      title: 'Watch previous seminars.',
      body: 'The conference builds on our LP Seminar Series at Stanford: 19 sessions, 87 speakers from 13 countries, $540B+ in assets represented and 7,100+ registrations.',
      columns: 3,
      items: [
        { tag: 'Video', title: 'YouTube', copy: 'Conversations with the allocators who have joined us on stage.', href: CI_CHANNELS.youtube },
        { tag: 'Podcast', title: 'Spotify', copy: 'Seminar conversations with institutional investors and executives.', href: CI_CHANNELS.spotify },
        { tag: 'Seminars', title: 'Stanford LP Seminars, Fall 2026', copy: 'Every session and allocator of the fall season.', href: `${CI_BASE}/lp-seminars` },
      ],
    },
    {
      type: 'cta',
      id: 'request',
      name: 'Request an invitation',
      what: 'Attend, speak or suggest a gathering',
      title: 'Seats are limited.',
      subhead:
        'Tell us who you are and whether you would like to speak, attend or suggest a satellite gathering. The form asks for your name, work email and organization. Hosted by Dr. Mohammad Rasouli, CEO of AIx2.',
      actions: [
        { label: 'Request an invitation', href: CI_INVITE_FORM, variant: 'primary' },
        {
          label: 'Suggest a gathering',
          href: `${CI_INVITE_FORM}?usp=pp_url&entry.1030186102=Suggesting+a+satellite+gathering+(coffee,+dinner,+hike+or+other)`,
          variant: 'secondary',
        },
        { label: 'Become a sponsor', href: `${CI_BASE}/sponsorship`, variant: 'secondary' },
      ],
    },
  ],
};
