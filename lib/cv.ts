import type { CSSProperties } from 'react';

/** Converte coordenadas do layout 1440 ({ x: 64, y: 44 }) em custom properties (--x, --y…). */
export function cv(vars: Record<string, number | string>, extra?: CSSProperties): CSSProperties {
  const out: Record<string, number | string> = {};
  for (const [k, v] of Object.entries(vars)) out[`--${k}`] = v;
  return { ...(out as CSSProperties), ...extra };
}
