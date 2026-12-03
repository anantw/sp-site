/**
 * One place for everything the owner may need to change.
 * Nothing in this file is shown as a claim unless the matching switch is on.
 */
export const site = {
  name: 'Sopiva',
  tagline: 'Just right, for you.',
  domain: 'getsopiva.com',
  url: 'https://getsopiva.com',
  description:
    'Scan any packaged food and see how a portion fits your carb target. Made for type 2 diabetes, prediabetes and anyone counting carbs.',
  /** The home page's browser tab and search result title. */
  homeTitle: 'Sopiva: Diabetes carb scanner for type 2 and prediabetes',
  publisher: 'InfiLogic Systems LLP',
  /**
   * The company behind Sopiva, as shown on infilogicsystems.com (read 29 Nov 2026).
   * Used on the legal pages and the contact page. The postal address appears only on /terms/.
   * Change it here if the company site changes.
   */
  company: {
    name: 'InfiLogic Systems LLP',
    url: 'https://infilogicsystems.com',
    address: 'HN 1-72459, Geeta Nagar, Nanded, MH, India, 431602',
    phone: '+91 9326121131',
    phoneHref: 'tel:+919326121131',
    /** Courts named in the company's own terms of use. */
    courts: 'Pune, Maharashtra, India',
  },

  /** App Store */
  appStoreName: 'Sopiva: Diabetes Carb Scanner',
  appStoreSubtitle: 'Barcode food check for type 2',
  appStoreUrl: 'https://apps.apple.com/us/app/TODO-owner', // TODO(owner): real App Store link
  /** false shows a "Coming soon to the App Store" button everywhere. */
  appStoreLive: false,

  /**
   * Email signup for the free meal plan. The form stays switched off until `action` is filled in.
   *
   * `action` is the address the provider's own HTML form posts to. Copy it from the
   * `<form action="...">` in the embed code the provider gives you:
   *   - MailerLite: Forms > Embedded forms > HTML code
   *   - Kit:        Grow > Landing Pages & Forms > your form > Embed > HTML
   *   - Buttondown: Settings > Embedding
   * The form is plain HTML: no provider script is loaded and no cookie is set by this site.
   * TODO(owner): paste the address, then send one test sign-up before launch.
   */
  email: {
    provider: 'mailerlite' as 'mailerlite' | 'kit' | 'buttondown',
    action: '' as string,
  },

  /**
   * Privacy-friendly analytics only. No ad trackers, ever.
   *   - plausible:  `id` is the full script address from Site Settings > Site Installation,
   *                 for example https://plausible.io/js/pa-XXXXXXXX.js
   *   - cloudflare: `id` is the Web Analytics beacon token
   * Both work without cookies. TODO(owner): choose one and fill in `id`.
   */
  analytics: {
    provider: 'none' as 'none' | 'plausible' | 'cloudflare',
    id: '' as string,
  },

  contactEmail: 'hello@getsopiva.com',
  social: {
    instagram: '', // TODO(owner)
    tiktok: '', // TODO(owner)
    youtube: '', // TODO(owner)
    facebook: '', // TODO(owner)
  },

  /**
   * "Rules set and reviewed by a registered dietitian" may appear only when this is true.
   * Stays false until the US RDN sign-off is done.
   */
  rdSignOff: false,

  /**
   * The legal pages (Privacy, Terms, Cookies, Medical disclaimer).
   * Set this to false to put a "Draft" banner on them and hide them from search engines.
   * They were written from the company's own policies on infilogicsystems.com and from the app spec.
   * TODO(owner): before the app is released, re-read "The Sopiva app" on /privacy/ against the build
   * you ship and against the privacy answers you give Apple. Change the date when the text changes.
   */
  legalFinal: true,
  legalUpdated: 'November 29, 2026' as string,

  /** Address of the company's public page at Ecologi, shown on /garden/ once it exists. */
  ecologiProfile: '' as string, // TODO(owner): for example https://ecologi.com/your-profile-name

  /**
   * A small notice at the bottom of the screen on a first visit. This site sets no cookies,
   * so it is a notice with a link to /cookies/, not a consent wall. false removes it.
   */
  cookieNotice: true,

  /** Privacy statements the site may make. Pages use only these, word for word. */
  privacyStatements: [
    'Photos are checked on your phone.',
    'A photo that is not food or a label is never uploaded.',
    'You can export your data at any time, for free.',
  ],
} as const;

export type Site = typeof site;

/** Field name each provider expects for the email address in its HTML form. */
export const EMAIL_FIELD: Record<Site['email']['provider'], string> = {
  mailerlite: 'fields[email]',
  kit: 'email_address',
  buttondown: 'email',
};
