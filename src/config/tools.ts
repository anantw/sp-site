/** The free tools. Each has its own page under /tools/. */
import type { PieceName, IconName } from '@/components/illustrations/kit';

export interface Tool {
  id: string;
  href: string;
  title: string;
  /** One line for cards and search results. */
  blurb: string;
  piece: PieceName;
  icon: IconName;
}

export const tools: Tool[] = [
  {
    id: 'net-carbs',
    href: '/tools/net-carb-calculator/',
    title: 'Net carb calculator',
    blurb: 'Total carbs minus fiber, for the amount you plan to eat.',
    piece: 'nutrition',
    icon: 'carbs',
  },
  {
    id: 'glycemic-load',
    href: '/tools/glycemic-load-calculator/',
    title: 'Glycemic load calculator',
    blurb: 'Turn a glycemic index and a portion into a Low, Medium or High load.',
    piece: 'bowl',
    icon: 'glycemic',
  },
  {
    id: 'portion',
    href: '/tools/carbs-per-portion/',
    title: 'Carbs per portion converter',
    blurb: 'Take the serving on the label and see the carbs in a ¼ cup, a ½ cup or a spoonful.',
    piece: 'cup',
    icon: 'cup',
  },
  {
    id: 'label',
    href: '/tools/label-decoder/',
    title: 'Label decoder',
    blurb: 'Type in the numbers from a Nutrition Facts panel and see each one explained.',
    piece: 'label-card',
    icon: 'labels',
  },
];

export const TOOL_NOTE = 'For information only. Your care team sets your targets.';
