/**
 * The arithmetic behind the free tools. Plain functions with no page code in them,
 * so they can be tested on their own (see scripts/test-tools.mjs).
 */

/** FDA Daily Values for adults, on a 2,000 calorie diet. */
export const DV = { fiber: 28, addedSugars: 50, sodium: 2300, satFat: 20 } as const;
/** One carb choice (carb serving) is about 15 g of carbohydrate. */
export const CARB_CHOICE = 15;

const VULGAR: Record<string, number> = { '¼': 0.25, '½': 0.5, '¾': 0.75, '⅓': 1 / 3, '⅔': 2 / 3, '⅛': 0.125, '⅜': 0.375, '⅝': 0.625, '⅞': 0.875 };

/**
 * Reads what a person typed: "12", "12.5", "1/2", "1 1/2", "½", "1½", "0,5".
 * Returns null for an empty box and NaN for something that is not a number.
 */
export function readNumber(text: string): number | null {
  let t = text.trim().replace(',', '.');
  if (t === '') return null;
  let extra = 0;
  for (const [ch, v] of Object.entries(VULGAR)) {
    if (t.includes(ch)) {
      extra = v;
      t = t.replace(ch, '').trim();
      break;
    }
  }
  if (t === '') return extra;
  const mixed = t.match(/^(\d+)\s+(\d+)\s*\/\s*(\d+)$/);
  if (mixed) return Number(mixed[3]) === 0 ? NaN : Number(mixed[1]) + Number(mixed[2]) / Number(mixed[3]);
  const frac = t.match(/^(\d+)\s*\/\s*(\d+)$/);
  if (frac) return Number(frac[2]) === 0 ? NaN : Number(frac[1]) / Number(frac[2]);
  if (!/^\d*\.?\d+$|^\d+\.$/.test(t)) return NaN;
  return Number(t) + extra;
}

/** 33 -> "33", 33.5 -> "33.5", 33.04 -> "33". */
export function show(n: number, digits = 1): string {
  const f = 10 ** digits;
  return String(Math.round(n * f) / f);
}

export const netCarbs = (total: number, fiber: number) => Math.max(0, total - fiber);

/** Glycemic load: glycemic index x carbs in the portion / 100, as a whole number. */
export const glycemicLoad = (gi: number, carbs: number) => Math.round((gi * carbs) / 100);
/** Low is 10 or less, Medium is 11 to 19, High is 20 or more. */
export const glTier = (gl: number): 'Low' | 'Medium' | 'High' => (gl <= 10 ? 'Low' : gl < 20 ? 'Medium' : 'High');

export const percentDV = (amount: number, dv: number) => Math.round((amount / dv) * 100);
/** The FDA's guide: 5% of the Daily Value or less is low, 20% or more is high. */
export const dvLevel = (pct: number): 'low' | 'high' | 'between' => (pct <= 5 ? 'low' : pct >= 20 ? 'high' : 'between');

/** Carb choices to the nearest half: 37 g -> "2½". */
export function carbChoices(carbs: number): string {
  const halves = Math.round((carbs / CARB_CHOICE) * 2);
  const whole = Math.floor(halves / 2);
  const half = halves % 2 === 1;
  if (whole === 0) return half ? '½' : '0';
  return `${whole}${half ? '½' : ''}`;
}

/* Portion converter */

export type Unit = 'cup' | 'tbsp' | 'tsp' | 'piece';
/** US kitchen measures: 1 cup = 16 tablespoons = 48 teaspoons. */
const TSP: Record<Exclude<Unit, 'piece'>, number> = { cup: 48, tbsp: 3, tsp: 1 };

interface Measure {
  label: string;
  /** Size in teaspoons, or in pieces for the piece unit. */
  size: number;
}
const MEASURES: Record<Unit, Measure[]> = {
  cup: [
    { label: '1 tablespoon', size: 3 },
    { label: '¼ cup', size: 12 },
    { label: '⅓ cup', size: 16 },
    { label: '½ cup', size: 24 },
    { label: '⅔ cup', size: 32 },
    { label: '¾ cup', size: 36 },
    { label: '1 cup', size: 48 },
    { label: '1½ cups', size: 72 },
  ],
  tbsp: [
    { label: '1 teaspoon', size: 1 },
    { label: '1 tablespoon', size: 3 },
    { label: '2 tablespoons', size: 6 },
    { label: '3 tablespoons', size: 9 },
    { label: '¼ cup', size: 12 },
    { label: '½ cup', size: 24 },
  ],
  tsp: [
    { label: '½ teaspoon', size: 0.5 },
    { label: '1 teaspoon', size: 1 },
    { label: '2 teaspoons', size: 2 },
    { label: '1 tablespoon', size: 3 },
    { label: '2 tablespoons', size: 6 },
  ],
  piece: [
    { label: '½ piece', size: 0.5 },
    { label: '1 piece', size: 1 },
    { label: '2 pieces', size: 2 },
    { label: '3 pieces', size: 3 },
    { label: '4 pieces', size: 4 },
  ],
};

export interface PortionRow {
  label: string;
  total: number;
  net: number | null;
  /** True for the row that matches the serving size on the label. */
  isLabel: boolean;
  /** True for the row whose carbs are closest to one carb choice (15 g). */
  nearChoice: boolean;
}

/**
 * Scales the label's serving to common kitchen measures.
 * `amount` and `unit` are the serving size printed on the label; `carbs` and `fiber` are per serving.
 */
export function portionRows(amount: number, unit: Unit, carbs: number, fiber: number | null): PortionRow[] {
  const servingSize = unit === 'piece' ? amount : amount * TSP[unit];
  const perUnit = carbs / servingSize;
  const fiberPerUnit = fiber === null ? null : fiber / servingSize;
  const rows = MEASURES[unit].map((m) => {
    const total = perUnit * m.size;
    return {
      label: m.label,
      total,
      net: fiberPerUnit === null ? null : Math.max(0, total - fiberPerUnit * m.size),
      isLabel: Math.abs(m.size - servingSize) < 0.01,
      nearChoice: false,
    };
  });
  let best = 0;
  rows.forEach((r, i) => {
    if (Math.abs(r.total - CARB_CHOICE) < Math.abs(rows[best].total - CARB_CHOICE)) best = i;
  });
  if (carbs > 0) rows[best].nearChoice = true;
  return rows;
}
