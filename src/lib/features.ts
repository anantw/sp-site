/** Reads src/data/features.json and applies the rules about what may be shown. */
import data from '@/data/features.json';
import type { IconName } from '@/components/illustrations/kit';

export interface Feature {
  id: string;
  status: 'live' | 'coming' | 'hidden';
  group: string;
  icon: IconName;
  title: string;
  body: string;
}

export const allFeatures = data.features as Feature[];

/** Everything that may appear on the site today: live features and announced ones. `hidden` shows nowhere. */
export const visibleFeatures = allFeatures.filter((f) => f.status === 'live' || f.status === 'coming');

/** 'live', 'coming' or 'hidden'. Pages use this to word a feature honestly, or to leave it out. */
export const featureStatus = (id: string): Feature['status'] => allFeatures.find((f) => f.id === id)?.status ?? 'hidden';

export const isLive = (id: string) => allFeatures.find((f) => f.id === id)?.status === 'live';
export const plus = data.plus;

export const GROUPS: { id: string; title: string; intro: string }[] = [
  { id: 'core', title: 'Scan and see', intro: 'What happens when you point your phone at a food.' },
  { id: 'you', title: 'Made for your household', intro: 'Your targets, your foods, and the people you shop for.' },
  { id: 'track', title: 'Keep track', intro: 'A light record of what you check and eat.' },
  { id: 'share', title: 'Share and stay private', intro: 'Your data is yours to keep and to take with you.' },
  { id: 'polish', title: 'Small touches', intro: 'Little things that make a quick check quicker.' },
];
