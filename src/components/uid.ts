/** Small deterministic id helper for SVG defs, so builds are reproducible. */
let n = 0;
export function uid(prefix = 'id'): string {
  n += 1;
  return `${prefix}-${n.toString(36)}`;
}
