import type { CaseStudyContent } from '../types';
import { meta } from './meta';

/*
 * Case study approved by the Píxel y Papel partners: qualitative, Pablo as
 * co-founder and technical lead of a four-partner project, never as sole
 * owner. No figures and no screenshots yet: add them only if the partners
 * provide them. A la Carta has not launched: say so, link only its public page
 * and never name or link a restaurant's menu (see docs/CONTENIDO.md).
 */
export const casePixelYPapel: CaseStudyContent = {
  meta: {
    title: 'Píxel y Papel: case study · Pablo Jordá',
    description:
      'Wedding websites live since 2024, with digital menus on the way. How I build Píxel y Papel’s products as co-founder and technical lead.',
  },
  hero: {
    kicker: 'Case study',
    title: 'Píxel y Papel',
    lead: 'A digital studio run by four partners, where I’m co-founder and technical lead. We make wedding websites, live since 2024, and we’re preparing digital menus for restaurants.',
  },
  summary:
    'A digital studio run by four partners, where I lead everything technical: wedding websites live since 2024 and, coming soon, digital menus for restaurants.',
  facts: [
    { label: 'Project', value: 'Wedding websites and digital menus' },
    { label: 'My role', value: 'Co-founder and technical lead' },
    { label: 'Team', value: 'Four partners' },
    { label: 'Status', value: 'Nos Casamos, live since 2024' },
  ],
  context: {
    title: 'Context',
    paragraphs: [
      'Píxel y Papel was started by four partners with a shared idea: every couple deserves a beautiful wedding website, with its own digital invitation and an easy way to know who’s coming.',
      'With weddings up and running, we’re taking the same idea to restaurants: turning something that was always on paper into a website of its own, without losing the character of whoever commissions it.',
      'The project brings together design, care for our clients and technology. My part, as a co-founder, is the technology: deciding how it’s built, building it and keeping it running.',
    ],
  },
  products: {
    title: 'Two products',
    items: [
      {
        title: 'Nos Casamos',
        status: 'Live',
        text: 'A website for each wedding, with a personal invitation for every guest and all the replies in one place.',
        link: { label: 'See Nos Casamos', href: 'https://www.pixelypapel.com/en/nos-casamos' },
      },
      {
        title: 'A la Carta',
        status: 'Coming soon',
        text: 'Each restaurant’s menu as a website in its own style, accessible and multilingual, that the restaurant keeps up to date itself.',
        link: { label: 'See A la Carta', href: 'https://www.pixelypapel.com/en/a-la-carta' },
      },
    ],
  },
  challenge: {
    title: 'The challenge',
    paragraphs: [
      'Every wedding is different, but the product had to be one. Each couple needed their own personalised website without every order turning into a new development project.',
    ],
    items: [
      'A unique website for each wedding, with its own design and copy, on a single platform.',
      'An RSVP that guests of every age can complete easily on their phone.',
      'A dashboard to manage guests and replies without depending on anyone.',
      'Several languages, good performance and a reliable foundation for a day that only happens once.',
    ],
  },
  solution: {
    title: 'The solution',
    paragraphs: [
      'I designed and built two pieces that work together: the studio’s website, which presents the products, and Nos Casamos, the platform that brings each wedding to life.',
    ],
    items: [
      {
        title: 'One website per wedding',
        text: 'Each wedding gets its own address and its own design, on a shared platform that doesn’t have to be rebuilt for every order.',
      },
      {
        title: 'Invitation and RSVP',
        text: 'Every invitation has its own personal link. Guests confirm attendance, menu, allergies and bus from their phone, without creating an account.',
      },
      {
        title: 'Management dashboard',
        text: 'Guests, replies, menus and buses in one place, with Excel import and export.',
      },
      {
        title: 'Private by default',
        text: 'A month after the wedding, the website hides the couple’s sensitive details on its own, such as phone numbers and bank account.',
      },
      {
        title: 'Solid technical foundation',
        text: 'Next.js and TypeScript, multiple languages, a managed database, automated tests and continuous deployment, with care for performance and accessibility.',
      },
    ],
  },
  role: {
    title: 'My role',
    paragraphs: [
      'I’m one of the four founding partners and the project’s technical lead. I own the architecture, the development of the studio’s website and both products, the infrastructure and the maintenance.',
      'The project belongs to all four of us: business decisions, design and the relationship with clients are teamwork. My contribution is making sure the technology lives up to that work.',
    ],
  },
  result: {
    title: 'The result',
    paragraphs: [
      'Nos Casamos has been live since 2024, helping real couples on one of the most important days of their lives. Each new wedding website launches without starting from scratch.',
      'What we’ve learned from weddings is the starting point for A la Carta, our second product, coming soon to restaurants.',
    ],
  },
  stack: {
    title: 'Technology',
    items: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'next-intl',
      'PostgreSQL',
      'Auth.js',
      'Jest',
      'Cypress',
      'Vercel',
    ],
  },
  link: { label: 'Visit Píxel y Papel', href: 'https://www.pixelypapel.com/' },
  cta: {
    title: 'Have a product in mind?',
    text: 'I can help you take it to production on the same technical foundation. Tell me your idea.',
    cta: { label: 'Tell me about your project', href: meta.routes.contact },
  },
};
