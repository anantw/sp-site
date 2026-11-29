/** The site's navigation. Change a label or an address here and the header, mobile menu and footer follow. */

export interface NavLink {
  href: string;
  label: string;
  /** Other address prefixes that should mark this link as the current section. */
  also?: string[];
}

/** The header, and the mobile menu in the same order. */
export const mainNav: NavLink[] = [
  { href: '/how-it-works/', label: 'How it works' },
  { href: '/how-we-rate/', label: 'How we rate' },
  { href: '/learn/', label: 'Library', also: ['/foods/'] },
  { href: '/tools/', label: 'Free tools' },
  { href: '/pricing/', label: 'Pricing' },
];

/** Extra links shown only in the mobile menu, under the main ones. */
export const menuExtra: NavLink[] = [
  { href: '/faq/', label: 'Questions' },
  { href: '/about/', label: 'About' },
  { href: '/contact/', label: 'Contact' },
];

export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: 'The app',
    links: [
      { href: '/how-it-works/', label: 'How it works' },
      { href: '/how-we-rate/', label: 'How we rate' },
      { href: '/garden/', label: 'The garden' },
      { href: '/pricing/', label: 'Pricing' },
      { href: '/faq/', label: 'Questions' },
    ],
  },
  {
    title: 'Learn',
    links: [
      { href: '/learn/', label: 'Library' },
      { href: '/foods/', label: 'Foods' },
      { href: '/learn/glossary/', label: 'Glossary' },
      { href: '/tools/', label: 'Free tools' },
    ],
  },
  {
    title: 'Sopiva',
    links: [
      { href: '/about/', label: 'About' },
      { href: '/editorial-standards/', label: 'Editorial standards' },
      { href: '/press/', label: 'Press kit' },
      { href: '/contact/', label: 'Contact' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { href: '/privacy/', label: 'Privacy' },
      { href: '/terms/', label: 'Terms' },
      { href: '/cookies/', label: 'Cookies' },
      { href: '/medical-disclaimer/', label: 'Medical disclaimer' },
    ],
  },
];

export const isCurrent = (link: NavLink, path: string) =>
  path === link.href || path.startsWith(link.href) || (link.also ?? []).some((p) => path.startsWith(p));
