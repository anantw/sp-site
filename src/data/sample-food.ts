/**
 * The invented sample food used in the home page demos. Not a real product or brand.
 * One serving is ½ cup with 36 g of net carbs, so against a 45 g breakfast target
 * a serving uses 80% of the target ("Fair for you" under the app's draft rules)
 * and 1 cup goes over.
 */
export const sampleFood = {
  name: 'Morning Oat Crunch',
  kind: 'Oat cereal',
  pack: '12 oz box',
  serving: '½ cup',
  occasion: 'breakfast',
  defaultTarget: 45,
  targets: [30, 45, 60],
  portions: [
    { id: 'q', label: '¼ cup', net: 18, note: 'That is half a serving.' },
    { id: 'h', label: '½ cup', net: 36, note: 'That is one serving.' },
    { id: 'f', label: '1 cup', net: 72, note: 'That is two servings.' },
  ],
} as const;

/** A second invented food for the hero: the approved "Good for you" board numbers. */
export const heroFood = {
  name: 'Nut and Seed Granola',
  meta: 'Sample food · 1 serving is ½ cup',
  occasion: 'breakfast',
  target: 45,
  portions: [
    { id: 'q', label: '¼ cup', net: 6, note: 'That is half a serving.' },
    { id: 'h', label: '½ cup', net: 12, note: 'That is one serving.' },
    { id: 'f', label: '1 cup', net: 24, note: 'That is two servings.' },
  ],
} as const;
