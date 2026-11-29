/**
 * Library categories. Add, rename or reorder them here.
 * `icon` is a name from the illustration kit; `cover` tells CoverArt which pieces suit the topic.
 */
import type { IconName, PieceName } from '@/components/illustrations/kit';

export interface CoverPiece {
  piece: PieceName;
  icon?: IconName;
  label?: string;
  fill?: number;
}

export interface Category {
  id: string;
  title: string;
  icon: IconName;
  /** Main objects CoverArt may draw for this topic. */
  cover: CoverPiece[];
  /** Smaller companion objects. */
  sides: CoverPiece[];
}

export const categories: Category[] = [
  {
    id: 'start-here',
    title: 'Start here',
    icon: 'start',
    cover: [{ piece: 'phone' }, { piece: 'barcode' }, { piece: 'bag', icon: 'start' }],
    sides: [{ piece: 'sprout' }, { piece: 'leaf' }, { piece: 'box', icon: 'cereal' }],
  },
  {
    id: 'carb-counting',
    title: 'Carb counting',
    icon: 'carbs',
    cover: [{ piece: 'cup', label: '½', fill: 0.5 }, { piece: 'bowl' }, { piece: 'bag', icon: 'carbs' }],
    sides: [{ piece: 'spoon' }, { piece: 'cup', label: '¼', fill: 0.3 }, { piece: 'plate' }],
  },
  {
    id: 'reading-labels',
    title: 'Reading labels',
    icon: 'labels',
    cover: [{ piece: 'nutrition' }, { piece: 'label-card', icon: 'cereal' }, { piece: 'box', icon: 'labels' }],
    sides: [{ piece: 'jar', icon: 'spreads' }, { piece: 'can', icon: 'soup' }, { piece: 'barcode' }],
  },
  {
    id: 'glycemic-index-load',
    title: 'Glycemic index & load',
    icon: 'glycemic',
    cover: [{ piece: 'plate' }, { piece: 'bowl' }, { piece: 'bag', icon: 'glycemic' }],
    sides: [{ piece: 'fork' }, { piece: 'spoon' }, { piece: 'glass' }],
  },
  {
    id: 'grocery-guides',
    title: 'Grocery guides',
    icon: 'grocery',
    cover: [{ piece: 'cart' }, { piece: 'tote' }, { piece: 'shelf' }],
    sides: [{ piece: 'bag', icon: 'snacks' }, { piece: 'bottle', icon: 'drinks' }, { piece: 'can', icon: 'legumes' }],
  },
  {
    id: 'breakfast',
    title: 'Breakfast',
    icon: 'breakfast',
    cover: [{ piece: 'bowl' }, { piece: 'box', icon: 'cereal' }, { piece: 'carton', icon: 'dairy' }],
    sides: [{ piece: 'spoon' }, { piece: 'glass' }, { piece: 'cup', label: '½', fill: 0.5 }],
  },
  {
    id: 'snacks',
    title: 'Snacks',
    icon: 'snacks',
    cover: [{ piece: 'bag', icon: 'snacks' }, { piece: 'jar', icon: 'nuts' }, { piece: 'box', icon: 'bars' }],
    sides: [{ piece: 'bowl' }, { piece: 'can', icon: 'nuts' }, { piece: 'cup', label: '¼', fill: 0.3 }],
  },
  {
    id: 'drinks',
    title: 'Drinks',
    icon: 'drinks',
    cover: [{ piece: 'bottle', icon: 'drinks' }, { piece: 'glass' }, { piece: 'can', icon: 'soda' }, { piece: 'carton', icon: 'juice' }],
    sides: [{ piece: 'glass' }, { piece: 'cup', label: '1', fill: 0.8 }, { piece: 'bottle', icon: 'coffee' }],
  },
  {
    id: 'eating-out',
    title: 'Eating out',
    icon: 'eatingout',
    cover: [{ piece: 'plate' }, { piece: 'glass' }],
    sides: [{ piece: 'fork' }, { piece: 'spoon' }],
  },
  {
    id: 'holidays-events',
    title: 'Holidays & events',
    icon: 'holidays',
    cover: [{ piece: 'box', icon: 'holidays' }, { piece: 'plate' }, { piece: 'jar', icon: 'sweets' }],
    sides: [{ piece: 'fork' }, { piece: 'glass' }, { piece: 'spoon' }],
  },
  {
    id: 'prediabetes',
    title: 'Prediabetes',
    icon: 'prediabetes',
    cover: [{ piece: 'bag', icon: 'prediabetes' }, { piece: 'plate' }, { piece: 'sprout' }],
    sides: [{ piece: 'leaf' }, { piece: 'cup', label: '½', fill: 0.5 }, { piece: 'fork' }],
  },
  {
    id: 'type-2',
    title: 'Type 2',
    icon: 'type2',
    cover: [{ piece: 'box', icon: 'type2' }, { piece: 'bowl' }, { piece: 'nutrition' }],
    sides: [{ piece: 'spoon' }, { piece: 'cup', label: '½', fill: 0.5 }, { piece: 'glass' }],
  },
  {
    id: 'type-1-carbs',
    title: 'Type 1 carbs',
    icon: 'type1',
    cover: [{ piece: 'cup', label: '1', fill: 0.8 }, { piece: 'nutrition' }, { piece: 'box', icon: 'type1' }],
    sides: [{ piece: 'spoon' }, { piece: 'bowl' }, { piece: 'label-card', icon: 'carbs' }],
  },
  {
    id: 'gestational-diabetes',
    title: 'Gestational diabetes',
    icon: 'gestational',
    cover: [{ piece: 'bowl' }, { piece: 'plate' }, { piece: 'carton', icon: 'gestational' }],
    sides: [{ piece: 'glass' }, { piece: 'spoon' }, { piece: 'leaf' }],
  },
  {
    id: 'glp-1',
    title: 'GLP-1 medicines & food',
    icon: 'medicine',
    cover: [{ piece: 'plate' }, { piece: 'jar', icon: 'medicine' }, { piece: 'glass' }],
    sides: [{ piece: 'fork' }, { piece: 'cup', label: '¼', fill: 0.3 }, { piece: 'spoon' }],
  },
  {
    id: 'family-caregiving',
    title: 'Family & caregiving',
    icon: 'family',
    cover: [{ piece: 'tote', icon: 'family' }, { piece: 'cart' }, { piece: 'box', icon: 'family' }],
    sides: [{ piece: 'bottle', icon: 'drinks' }, { piece: 'bag', icon: 'fruit' }, { piece: 'carton', icon: 'dairy' }],
  },
  {
    id: 'myths-facts',
    title: 'Myths & facts',
    icon: 'myths',
    cover: [{ piece: 'label-card', icon: 'myths' }, { piece: 'box', icon: 'myths' }, { piece: 'jar', icon: 'myths' }],
    sides: [{ piece: 'bottle', icon: 'drinks' }, { piece: 'bowl' }, { piece: 'nutrition' }],
  },
  {
    id: 'recipes',
    title: 'Recipes',
    icon: 'recipes',
    cover: [{ piece: 'bowl' }, { piece: 'jar', icon: 'recipes' }, { piece: 'plate' }],
    sides: [{ piece: 'spoon' }, { piece: 'fork' }, { piece: 'cup', label: '1', fill: 0.8 }],
  },
];

export const categoryById = new Map(categories.map((c) => [c.id, c]));

/** Used when an article names a category that is not in the list. */
export const fallbackCategory: Category = {
  id: 'general',
  title: 'Library',
  icon: 'plant',
  cover: [{ piece: 'bag', icon: 'plant' }, { piece: 'bowl' }, { piece: 'plate' }],
  sides: [{ piece: 'leaf' }, { piece: 'spoon' }, { piece: 'sprout' }],
};
