/**
 * Category icons. 24 x 24 grid, drawn as lines with rounded ends (stroke is set by the caller).
 * The first few match the icons already used in the app (bowl, drop, leaf, bottle).
 * Add an icon by adding a key here; it is then available everywhere by name.
 */
export const ICONS = {
  // Foods
  cereal: '<path d="M4 11h16a8 8 0 0 1-16 0zM9 7c0-1 1-1 1-2M13 7c0-1 1-1 1-2"/>',
  bread: '<path d="M6 10a3.500 3.500 0 0 1 1-6.500h10a3.500 3.500 0 0 1 1 6.500v8a1.500 1.500 0 0 1-1.500 1.500h-9A1.500 1.500 0 0 1 6 18z"/><path d="M10 9.500h.01M14 9.500h.01"/>',
  pasta: '<path d="M4.500 7.500c2.500 1 5 2.500 7.500 4.500-2.500 2-5 3.500-7.500 4.500zM19.500 7.500c-2.500 1-5 2.500-7.500 4.500 2.500 2 5 3.500 7.500 4.500zM12 10v4"/>',
  rice: '<path d="M4 12h16a8 8 0 0 1-16 0zM6.500 12a5.500 5.500 0 0 1 11 0M10 9.300l1 .7M13.800 8.800l-.7 1"/>',
  snacks: '<path d="M12 4l8 14.500H4z"/><path d="M11.500 11.500h.01M14 15h.01M9.500 15.200h.01"/>',
  drinks: '<path d="M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11z"/>',
  dairy: '<path d="M8 8.500l2-4.500h4l2 4.500V19a1.500 1.500 0 0 1-1.500 1.500h-5A1.500 1.500 0 0 1 8 19zM8 8.500h8M8 13.500h8"/>',
  cheese: '<path d="M3 15l10.500-9c4.300 1 7.500 4.500 7.500 9v4H3zM3 15h18"/><circle cx="9.500" cy="12.300" r="1"/><circle cx="15" cy="11" r="1.200"/>',
  yogurt: '<path d="M5 9.500h14M6 9.500l1.300 9.600a1.500 1.500 0 0 0 1.500 1.400h6.400a1.500 1.500 0 0 0 1.500-1.400L18 9.500M13.500 9.500L16.500 3M7 14h10"/>',
  fruit: '<path d="M12 8c-2-1.600-6-1-6 4 0 4 2.500 8 5 8 .7 0 1-.4 1-.4s.3.4 1 .4c2.500 0 5-4 5-8 0-5-4-5.600-6-4zM12 8c0-2 1-3.500 3-4"/>',
  vegetables: '<path d="M4 20l5.500-11.500a4.250 4.250 0 0 1 6 6zM14.500 9.500L17 4M14.500 9.500L20 7.500M9 13l2 2M7 16.500l1.500 1.500"/>',
  legumes: '<g transform="rotate(-28 12 12)"><path d="M2.500 12c3-4.700 16-4.700 19 0-3 4.700-16 4.700-19 0z"/><circle cx="8" cy="12" r="1.500"/><circle cx="12" cy="12" r="1.500"/><circle cx="16" cy="12" r="1.500"/></g>',
  nuts: '<path d="M6 10.500a6 6 0 0 1 12 0zM7 10.500c0 5 2.500 8.500 5 9.500 2.500-1 5-4.500 5-9.500M12 4.500V2.500"/>',
  sweets: '<circle cx="12" cy="12" r="4.500"/><path d="M7.500 12L3 9v6zM16.500 12L21 9v6z"/>',
  frozen: '<path d="M12 3v18M4.200 7.500l15.600 9M19.800 7.500l-15.600 9M12 6.500l-2-2M12 6.500l2-2M12 17.500l-2 2M12 17.500l2 2"/>',
  sauces: '<path d="M10 3h4v3c0 1 2 2 2 4v9a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-9c0-2 2-3 2-4zM8 13h8"/>',
  condiments: '<path d="M12 2.500l1.500 4h-3zM9 6.500h6a2 2 0 0 1 2 2V19a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V8.500a2 2 0 0 1 2-2zM7 11.500h10M7 16h10"/>',
  eggs: '<path d="M12 3c3.500 0 6.500 5.500 6.500 10a6.500 6.500 0 0 1-13 0C5.500 8.500 8.500 3 12 3z"/>',
  meat: '<circle cx="14.500" cy="9.500" r="5.500"/><path d="M10.600 13.400L7.600 16.400"/><circle cx="5.800" cy="16.200" r="1.500"/><circle cx="7.800" cy="18.200" r="1.500"/>',
  fish: '<path d="M3 12c3-4.500 8-6 12-3.500L20 6v12l-5-2.500C11 18 6 16.500 3 12z"/><path d="M8 11.200h.01"/>',
  oils: '<path d="M10.500 3h3v4l2.500 3.500v9a1.500 1.500 0 0 1-1.500 1.500h-5A1.500 1.500 0 0 1 8 19.500v-9L10.500 7z"/><path d="M12 12.500c1 1.200 1.800 2.200 1.800 3.200a1.800 1.800 0 0 1-3.600 0c0-1 .8-2 1.800-3.200z"/>',
  soup: '<path d="M5 10.500h14V16a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM3 13h2M19 13h2M10 7.500c0-1 1-1 1-2M14 7.500c0-1 1-1 1-2"/>',
  coffee: '<path d="M5 9.500h11V16a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM16 11.500h1.500a2.500 2.500 0 0 1 0 5H16M8.500 6.500c0-1 1-1 1-2M12.500 6.500c0-1 1-1 1-2"/>',
  bars: '<g transform="rotate(-30 12 12)"><rect x="3" y="8" width="18" height="8" rx="2"/><path d="M9 8v8M15 8v8"/></g>',
  juice: '<path d="M6.500 8.500h11l-1.200 10.600a1.500 1.500 0 0 1-1.500 1.400H9.200a1.500 1.500 0 0 1-1.500-1.400zM7 13h10M13 8.500l2-5.500h2.500"/>',
  soda: '<path d="M8.500 4h7L17 6.500v11L15.500 20h-7L7 17.500v-11zM7 13.500c3.300-2.200 6.700 2.200 10 0M10.500 4l1-1.500h2"/>',
  icecream: '<path d="M7.500 11a4.500 4.500 0 1 1 9 0M6.500 11h11L12 21z"/>',
  baking: '<g transform="rotate(-45 12 12)"><rect x="6.500" y="8.500" width="11" height="7" rx="3"/><path d="M6.500 12h-4M17.500 12h4"/></g>',
  spreads: '<path d="M7.500 4h9v3h-9zM6.500 7h11A1.500 1.500 0 0 1 19 8.500V19a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V8.500A1.500 1.500 0 0 1 6.500 7zM9 12h6v4.500H9z"/>',
  plant: '<path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14zM5 19l7-7"/>',
  glass: '<path d="M7 4h10l-1 15a1.500 1.500 0 0 1-1.500 1.400h-5A1.500 1.500 0 0 1 8 19zM7.500 10h9"/>',
  // Library topics
  start: '<path d="M6 21V4M6 5h11l-2.500 3.500L17 12H6"/>',
  carbs: '<path d="M12 21V9M12 9c-2 0-3-1.500-3-3.500 2 0 3 1.500 3 3.500zM12 9c2 0 3-1.500 3-3.500-2 0-3 1.500-3 3.500zM12 14c-2 0-3-1.500-3-3.500 2 0 3 1.500 3 3.500zM12 14c2 0 3-1.500 3-3.500-2 0-3 1.500-3 3.500zM12 5.500V3"/>',
  labels: '<path d="M6 3h12a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM8.500 7h7M8.500 11h7M8.500 14.500h4.500M8.500 17.500h2.500"/>',
  glycemic: '<path d="M4 17a8 8 0 0 1 16 0zM12 17l3.500-5M12 9v1.500M6.500 12.500l1 1"/>',
  grocery: '<path d="M3 4h2.500l2.300 10.500h9.700L19.500 7H6.200"/><circle cx="9" cy="18.500" r="1.300"/><circle cx="16.500" cy="18.500" r="1.300"/>',
  breakfast: '<path d="M3 17h18M7 17a5 5 0 0 1 10 0M12 7.500V9.500M5.800 10.800l1.400 1.400M18.200 10.800l-1.400 1.400M8 20.500h8"/>',
  eatingout: '<path d="M3 19.500h18M5.500 16.500a6.500 6.500 0 0 1 13 0zM12 10V8"/>',
  holidays: '<path d="M4 10h16v10H4zM3 7h18v3H3zM12 7v13M12 7c-1.500-3-5-3-5-1s3 1 5 1zM12 7c1.500-3 5-3 5-1s-3 1-5 1z"/>',
  family: '<path d="M4 11l8-7 8 7M6 9.500V20h12V9.500"/><path d="M12 17.500c-2-1.300-3-2.300-3-3.500a1.500 1.500 0 0 1 3-.5 1.500 1.500 0 0 1 3 .5c0 1.200-1 2.200-3 3.500z"/>',
  myths: '<path d="M5 4.500h14a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-6l-4 4v-4H5a1 1 0 0 1-1-1v-10a1 1 0 0 1 1-1zM10.200 8.700a2 2 0 1 1 3 1.700c-.7.4-1.200.8-1.200 1.400M12 14.200h.01"/>',
  recipes: '<path d="M12 6c-2-1.500-5-1.500-8-1v13c3-.5 6-.5 8 1 2-1.500 5-1.500 8-1V5c-3-.5-6-.5-8 1zM12 6v13"/>',
  medicine: '<g transform="rotate(-45 12 12)"><rect x="3.500" y="8" width="17" height="8" rx="4"/><path d="M12 8v8"/></g>',
  gestational: '<path d="M12 20c-5-3.500-8-6.500-8-10a4 4 0 0 1 8-1.500A4 4 0 0 1 20 10c0 3.500-3 6.500-8 10z"/>',
  type1: '<circle cx="12" cy="12" r="8.500"/><path d="M10.500 9.500l2-1.500v8"/>',
  type2: '<circle cx="12" cy="12" r="8.500"/><path d="M9.800 10a2.200 2.200 0 1 1 3.800 1.500L9.800 16h4.600"/>',
  prediabetes: '<path d="M12 21V3M12 5h6l2 2-2 2h-6M12 11H6l-2 2 2 2h6"/>',
  // App and interface
  barcode: '<path d="M4 8V5h3M17 5h3v3M20 16v3h-3M7 19H4v-3M8 9v6M12 9v6M16 9v6"/>',
  cup: '<path d="M4 8h12l-1 9.500a2 2 0 0 1-2 1.800H7a2 2 0 0 1-2-1.800zM16 10h3.500a1.500 1.500 0 0 1 0 3h-3.800M5 12.500h10.500"/>',
  person: '<circle cx="12" cy="8" r="3.500"/><path d="M5 20c0-3.500 3-6 7-6s7 2.500 7 6"/>',
  people: '<circle cx="9" cy="8.500" r="3"/><path d="M3 19.500c0-3 2.700-5 6-5s6 2 6 5M15.500 5.800a3 3 0 0 1 0 5.400M17.500 14.800c2 .7 3.500 2.300 3.500 4.700"/>',
  lock: '<rect x="5" y="10.500" width="14" height="10" rx="2.500"/><path d="M8 10.500V8a4 4 0 0 1 8 0v2.500M12 14.500v2"/>',
  download: '<path d="M12 4v9M8 9.500l4 4 4-4M5 17.500V19a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1.500"/>',
  bell: '<path d="M6 16.500V11a6 6 0 0 1 12 0v5.500l1.500 2h-15zM10 20.500a2 2 0 0 0 4 0"/>',
  sound: '<path d="M4 10v4h3l4.500 3.500v-11L7 10zM15.500 9a4 4 0 0 1 0 6M18 6.500a7.500 7.500 0 0 1 0 11"/>',
  widget: '<rect x="6" y="3" width="12" height="18" rx="3"/><rect x="9" y="7" width="6" height="4" rx="1.200"/>',
  list: '<path d="M8.500 7H19M8.500 12H19M8.500 17H19M4.800 7h.01M4.800 12h.01M4.800 17h.01"/>',
  tree: '<path d="M12 21v-6M12 15a5.500 5.500 0 1 0 0-11 5.500 5.500 0 0 0 0 11zM12 12.500l2.200-2.200"/>',
  over: '<path d="M4 17l6-6 4 4 6-8M14 7h6v6"/>',
  close: '<path d="M7 7l10 10M17 7L7 17"/>',
  check: '<path d="M5 12l5 5 9-10"/>',
  info: '<circle cx="12" cy="12" r="8.500"/><path d="M12 11v5M12 8h.01"/>',
} as const;

export type IconName = keyof typeof ICONS;
export const ICON_NAMES = Object.keys(ICONS) as IconName[];

/** A standalone icon as an SVG string. */
export function iconSvg(name: IconName, size = 24, stroke = 2, color = 'currentColor'): string {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name]}</svg>`;
}
