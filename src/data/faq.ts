/**
 * Questions and answers for /faq/ and the pricing page.
 * Every answer must be true of the app today. Prices and limits come from features.json
 * and the privacy answers use only the statements in src/config/site.ts.
 */
import { site } from '@/config/site';
import { plus, featureStatus } from '@/lib/features';

export interface Faq {
  q: string;
  a: string;
}
export interface FaqGroup {
  id: string;
  title: string;
  items: Faq[];
}

const [photosChecked, notUploaded, exportFree] = site.privacyStatements;
const trees = featureStatus('real-trees');
const soon = trees === 'coming';

const analyticsAnswer =
  site.analytics.provider === 'none'
    ? 'This website has no advertising trackers and no analytics. It sets no cookies.'
    : `This website has no advertising trackers and sets no cookies. It counts page views with ${site.analytics.provider === 'plausible' ? 'Plausible' : 'Cloudflare Web Analytics'}, which does not use cookies.`;

export const faqGroups: FaqGroup[] = [
  {
    id: 'app',
    title: 'About the app',
    items: [
      {
        q: 'What is Sopiva?',
        a: 'Sopiva is an iPhone app. You scan the barcode on a packaged food and see how a portion fits the carb target you set, before you eat it.',
      },
      {
        q: 'Who is it for?',
        a: 'Adults in the US with type 2 diabetes or prediabetes, people who shop for a family member, and anyone counting carbs. People with type 1 get a carbs-only view.',
      },
      {
        q: 'Can I download it now?',
        a: site.appStoreLive ? 'Yes. Sopiva is on the App Store and is free to download.' : 'Not yet. Sopiva is coming soon to the App Store.',
      },
      {
        q: 'Is there an Android version?',
        a: 'No. Sopiva is an iPhone app.',
      },
      {
        q: 'Does it work without a signal?',
        a: 'Yes, for the most-scanned US products, which come with the app. Other products need a connection the first time you scan them.',
      },
      {
        q: 'What if the barcode is not found?',
        a: 'Snap the Nutrition Facts label. The numbers are read on your phone, or you can type them in.',
      },
    ],
  },
  {
    id: 'results',
    title: 'Your results',
    items: [
      {
        q: 'Does Sopiva grade foods?',
        a: 'No. Sopiva never grades a brand or a product. It shows how a portion fits your own carb target, and tells you why. The same food can suit someone else.',
      },
      {
        q: 'Where does my carb target come from?',
        a: 'You set it. The best numbers come from your doctor, dietitian or diabetes educator. The app offers starting values that you can change at any time.',
      },
      {
        q: 'What is the glycemic load tier?',
        a: 'Glycemic load combines how fast a food’s carbs act with how many carbs are in a serving. Sopiva shows it as Low, Medium or High. For packaged foods it is worked out from the label and the kind of food, so the app always calls it an estimate.',
      },
      {
        q: 'What is the label check?',
        a: 'A count of facts from the label, such as a high amount of added sugars, saturated fat or sodium, measured against the FDA Daily Values. You see No flags, 1 flag or 2 flags, and each flag is named.',
      },
      {
        q: 'I have type 1 diabetes. Can I use Sopiva?',
        a: 'Yes. You get a carbs-only view: the carbs in each portion, with grades off by default. Sopiva gives no dosing help. Never use numbers from Sopiva to work out an insulin dose.',
      },
      {
        q: 'Is Sopiva medical advice?',
        a: 'No. Sopiva gives nutrition information. It does not diagnose or treat any condition. Talk to your care team about your targets and your medicines.',
      },
    ],
  },
  {
    id: 'pricing',
    title: 'Price and plans',
    items: [
      {
        q: 'Is Sopiva free?',
        a: 'Yes. Sopiva is free to download, and scanning is free.',
      },
      {
        q: 'What does Sopiva Plus cost?',
        a: `${plus.yearly} with a 7-day free trial, which is about 58¢ a week. Or ${plus.monthly}.`,
      },
      {
        q: 'What does Plus add?',
        a: 'The weekly report, PDF export, unlimited label snaps and saves, and your full history.',
      },
      {
        q: 'What happens to my history on the free plan?',
        a: 'You see today plus the last 7 days. Older entries are never deleted. They come back when you upgrade.',
      },
      {
        q: 'Do I have to pay to get my data out?',
        a: 'No. Exporting your data is always free.',
      },
      {
        q: 'How do I cancel Plus?',
        a: 'Plus is a subscription through Apple. You can cancel at any time in the Settings app on your iPhone: tap your name, then Subscriptions.',
      },
    ],
  },
  {
    id: 'garden',
    title: trees === 'hidden' ? 'The garden' : 'The garden and real trees',
    items: [
      {
        q: 'What are leaves and garden trees?',
        a: 'You earn a leaf for each different food you check, up to 25 a day. Every ten leaves grow a tree in your garden. Leaves and the garden are free.',
      },
      {
        q: 'Do I lose leaves if I miss a day?',
        a: 'No. A leaf you have earned is never taken away. There are no streaks to break and no leaderboard.',
      },
      ...(trees === 'hidden'
        ? []
        : [
            {
              q: 'How do real trees work?',
              a: `${soon ? 'Real trees are coming in an update after launch. ' : ''}On Sopiva Plus, your fifth garden tree funds a real tree, and after that every fifteenth does. We fund up to one real tree in each quarter and up to four in a year, through Ecologi.`,
            },
            {
              q: 'Can I check that a real tree exists?',
              a: `Yes. Each real tree ${soon ? 'will have' : 'has'} its own random code, such as “Garden 7K2Q”, on its certificate and on our public page at Ecologi. The code never carries your name or anything about your health. No one can point to one person’s tree in the ground, because Ecologi spreads funding across planting projects.`,
            },
            {
              q: 'Do I get real trees on the free plan?',
              a: 'No. Real trees are part of Sopiva Plus, and they are not earned during a free trial. Leaves and garden trees are free for everyone.',
            },
          ]),
    ],
  },
  {
    id: 'privacy',
    title: 'Privacy and data',
    items: [
      {
        q: 'What happens to the photos I take?',
        a: `${photosChecked} ${notUploaded}`,
      },
      {
        q: 'Can I get my data out?',
        a: `Yes. ${exportFree}`,
      },
      {
        q: 'Does this website track me?',
        a: analyticsAnswer,
      },
      {
        q: 'Where does the food data come from?',
        a: 'From USDA FoodData Central and Open Food Facts. Open Food Facts is an open database that anyone can add to, so a number can be out of date. The label on the pack is always the final word.',
      },
      {
        q: 'I found a wrong number. What should I do?',
        a: `Please tell us at ${site.contactEmail}. Include the product name and the number on the label.`,
      },
    ],
  },
];

export const faqGroup = (id: string) => faqGroups.find((g) => g.id === id)!;
