import type { PageContent } from './types';
import { CI_BASE, CI_CHANNELS, CI_SPONSOR_FORM } from './capitalAndInnovation';

/**
 * Sponsorship for the Capital & Innovation Conference. Rebuilt inside the site from the user's own
 * sponsorship page (claude.ai artifact, as of December 16, 2026).
 */
const reserve = (pkg: string) => `${CI_SPONSOR_FORM}?usp=pp_url&entry.2094690412=${encodeURIComponent(pkg)}`;

export const ciSponsorship: PageContent = {
  route: `${CI_BASE}/sponsorship`,
  seo: {
    title: 'Sponsor the Capital & Innovation Conference · April 1, 2027',
    description:
      'Four sponsor packages, with one firm per service category and four places for funds. The AI IPO wave and what it means for LP portfolios. April 1, 2027, Stanford, California.',
  },
  hero: {
    name: 'Sponsorship',
    what: 'Capital & Innovation Conference · April 1, 2027 · Stanford, California',
    title: 'Sponsor the Capital & Innovation Conference.',
    subhead:
      'The AI IPO wave and what it means for LP portfolios, with top allocators, pre-IPO executives and AI researchers. Main conference on April 1, satellite events on March 31 and April 2.',
    actions: [
      { label: 'Reserve a place', href: CI_SPONSOR_FORM, variant: 'primary' },
      { label: 'See the conference', href: `${CI_BASE}/conference`, variant: 'secondary' },
    ],
  },
  blocks: [
    {
      type: 'stats',
      id: 'audience',
      name: 'Audience',
      what: 'Who your firm will meet',
      title: 'Top LP allocators, GP fund managers, pre-IPO executives and AI researchers.',
      body: 'We are still inviting pre-IPO executives and AI researchers to speak. At the main conference, sponsors and paying guests will take no more than 40% of the places.',
      items: [
        { figure: '33', text: 'people confirmed so far, 31 speaking and 2 attending', source: 'As of December 16, 2026', facts: [] },
        { figure: '$700B+', text: 'in published assets at their institutions', source: 'Latest figures from the 16 institutions that publish them', facts: [] },
        { figure: '60', text: 'speakers planned, 31 confirmed', source: 'Conference plan', facts: [] },
        { figure: '300', text: 'attendees planned at the main conference, by invitation', source: 'Conference plan', facts: [] },
      ],
    },
    {
      type: 'list',
      id: 'media',
      name: 'Media coverage',
      what: 'Journalists in the room',
      title: 'In the room with two of the most widely read newspapers in the United States.',
      body: 'Journalists attend independently and decide what they cover.',
      style: 'bullet',
      items: ['The Wall Street Journal', 'The New York Times'],
    },
    {
      type: 'compare',
      id: 'packages',
      name: 'Packages',
      what: 'Fixed prices and a limited number of places',
      title: 'Four ways to sponsor.',
      highlight: 'none',
      columns: ['Lead Sponsor', 'Category Partner', 'Hospitality Sponsor', 'Satellite Host'],
      rows: [
        { label: 'Price', cells: ['$75,000', '$35,000', '$20,000', '$15,000'] },
        { label: 'Places', cells: ['1', '9: 5 for service firms, 4 for funds', '3: breakfast, lunch, closing reception', 'On March 31 and April 2'] },
        {
          label: 'For',
          cells: [
            'One firm that wants to open the conference and host its speakers',
            'Funds, and firms that advise or serve investors and pre-IPO companies',
            'Firms that want to welcome the whole room at one moment of the day',
            'Firms whose customers are founders and the wider tech community',
          ],
        },
        { label: 'Audience', cells: ['Main conference and all satellite events', 'Main conference', 'Main conference', 'Open to the Bay Area and Stanford community'] },
        { label: 'Conference passes', cells: ['5', '3', '2', '2'] },
        { label: 'Speakers’ dinner, March 31', cells: ['Named host, with 4 seats', '1 seat', 'Not included', 'Not included'] },
        { label: 'On stage', cells: ['Three-minute welcome to open the day', 'Introduces one session', 'One-minute welcome at the meal or reception you host', 'Opens your own event'] },
        {
          label: 'In the program',
          cells: [
            'Hosts one lunch table, and may propose one panelist, subject to program approval',
            'Hosts one lunch table on a topic in your field',
            'Named host of that meal or reception',
            'Named host of a talk, demo evening or coffee hour planned with us',
          ],
        },
        {
          label: 'Logo',
          cells: [
            'First position on the conference page, program, signage and satellite events',
            'Conference page, program and signage',
            'Conference page, program and signage at your event',
            'Conference page and signage at your event',
          ],
        },
        { label: 'Other costs', cells: ['None', 'None', 'None', 'Venue and catering for your event'] },
        { label: 'Next conference', cells: ['First option on the lead place', 'First option on your place', 'First option on the same place', 'First option on the same place'] },
      ],
    },
    {
      type: 'cta',
      id: 'reserve-package',
      name: 'Reserve a package',
      what: 'Pick the package you would like',
      title: 'Reserve your place.',
      subhead: 'Each button opens the sponsor form with the package filled in.',
      actions: [
        { label: 'Lead Sponsor, $75,000', href: reserve('Lead Sponsor, $75,000'), variant: 'primary' },
        { label: 'Category Partner, $35,000', href: reserve('Category Partner, $35,000'), variant: 'secondary' },
        { label: 'Hospitality Sponsor, $20,000', href: reserve('Hospitality Sponsor, $20,000'), variant: 'secondary' },
        { label: 'Satellite Host, $15,000', href: reserve('Satellite Host, $15,000'), variant: 'secondary' },
      ],
    },
    {
      type: 'cards',
      id: 'categories',
      name: 'Categories',
      what: 'Nine Category Partner places',
      title: 'Five for service firms, one in each category. Four for funds of any type.',
      body: 'Only a Category Partner or the Lead Sponsor reserves a service category. Once it is reserved, we accept no new sponsors from that category. Hospitality Sponsors and Satellite Hosts do not close a category to other firms.',
      columns: 3,
      items: [
        { tag: 'Service firm', title: 'Law', copy: 'Counsel to companies going public and to the funds behind them.' },
        { tag: 'Service firm', title: 'Audit and tax', copy: 'IPO readiness, fund audits and tax planning.' },
        { tag: 'Service firm', title: 'Private banking and wealth', copy: 'Banks that serve founders, executives and families.' },
        { tag: 'Service firm', title: 'Software and data for LPs and family offices', copy: 'The tools allocators use to run their portfolios.' },
        { tag: 'Service firm', title: 'Listing venues, secondaries and private-market liquidity', copy: 'Where private shares find their buyers.' },
        { tag: 'Fund', title: 'Venture capital funds', copy: 'Early and growth-stage investors in AI and technology.' },
        { tag: 'Fund', title: 'Private equity funds', copy: 'Buyout and growth equity managers.' },
        { tag: 'Fund', title: 'Private credit funds', copy: 'Direct lending and other private debt managers.' },
        { tag: 'Fund', title: 'Other types of funds', copy: 'Hedge, real estate, infrastructure and other strategies.' },
      ],
    },
    {
      type: 'timeline',
      id: 'days',
      name: 'Three days',
      what: 'Where sponsors appear',
      title: 'Where sponsors appear over the three days.',
      body: 'The full agenda will be announced later. Informal gatherings that speakers and guests suggest, such as a coffee or a hike, are separate from the sponsored satellite events.',
      items: [
        { when: 'March 31 · Wednesday', title: 'Speakers’ dinner and satellite events', copy: 'Dinner hosted by the Lead Sponsor, with a seat for each Category Partner. Each satellite event has its own Satellite Host.' },
        {
          when: 'April 1 · Thursday, main conference',
          title: 'Breakfast, welcome, sessions, lunch and reception',
          copy: 'Breakfast and lunch by Hospitality Sponsors, opening welcome by the Lead Sponsor, one session introduced by each Category Partner, lunch tables hosted by the Lead Sponsor and Category Partners, closing reception by a Hospitality Sponsor.',
        },
        { when: 'April 2 · Friday', title: 'Satellite events', copy: 'Talks, demo evenings or coffee hours, open to the Bay Area and Stanford community.' },
      ],
    },
    {
      type: 'stats',
      id: 'record',
      name: 'Track record',
      what: 'The LP Seminar Series at Stanford',
      title: 'Built on 19 seminars with leading allocators.',
      body: 'The conference grows out of our LP Seminar Series at Stanford, where the CIOs and CEOs of pension funds, endowments, foundations and family offices speak on stage.',
      items: [
        { figure: '$540B+', text: 'in assets represented', source: 'AIx2 series record', facts: [] },
        { figure: '87', text: 'speakers from 13 countries, 78% of whom traveled to join us', source: 'AIx2 series record', facts: [] },
        { figure: '80%', text: 'of the latest 64 speakers are CIOs, CEOs, presidents or founders', source: 'AIx2 series record', facts: [] },
        { figure: '7,100+', text: 'registrations, with 150–300 attendees per session', source: 'AIx2 series record', facts: [] },
      ],
    },
    {
      type: 'cards',
      id: 'promise',
      name: 'Our promise',
      what: 'What we promise our guests',
      title: 'A discussion, not a sales event.',
      body: 'Allocators come because the day is a discussion. Keeping it that way is what makes the room worth sponsoring.',
      columns: 4,
      items: [
        { title: 'An independent program', copy: 'The organizers choose the speakers and topics, and speakers take part free of charge. Stage time for sponsors is limited to what the packages list.' },
        { title: 'Guests choose whom they meet', copy: 'Sponsorship does not buy meetings with allocators, and we share contact details only with a guest’s permission.' },
        { title: 'Flat fees', copy: 'Fees are never tied to an investment, an introduction or capital raised.' },
        { title: 'No endorsement', copy: 'Sponsorship is not an endorsement of any firm, product or service by Stanford University, the speakers or their institutions.' },
      ],
    },
    {
      type: 'timeline',
      id: 'reserve-steps',
      name: 'How to reserve',
      what: 'Places go to the first suitable firms to commit',
      title: 'From request to the conference.',
      items: [
        { when: 'Now', title: 'Send the sponsor form', copy: 'With the package you would like and your type of firm.' },
        { when: '10 days', title: 'Your place is held', copy: 'Once we confirm the fit, we hold your place this long while the agreement is signed.' },
        { when: 'January 30', title: 'Sponsorship closes' },
        { when: 'February 15', title: 'Last day for payment' },
        { when: 'March 12', title: 'Logo and guest names', copy: 'Send your logo and the names of your guests.' },
        { when: 'April 1', title: 'The conference', copy: 'With satellite events the day before and after.' },
      ],
    },
    {
      type: 'cta',
      id: 'reserve',
      name: 'Reserve a place',
      what: 'A request, not a commitment',
      title: 'Send your request.',
      subhead:
        'The form takes about two minutes and asks for your work email, name, title, company, type of firm and the package you would like. We reply to your email. Prefer email? Write to mrasouli@aix2.ai.',
      actions: [
        { label: 'Open the sponsor form', href: CI_SPONSOR_FORM, variant: 'primary' },
        { label: 'Email us', href: 'mailto:mrasouli@aix2.ai?subject=Sponsoring%20the%20Capital%20%26%20Innovation%20Conference', variant: 'secondary' },
        { label: 'Watch the seminars', href: CI_CHANNELS.youtube, variant: 'secondary' },
      ],
    },
  ],
};
