// Data for the standalone home page, ported verbatim from the approved
// mockup's build.cjs so the baked HTML matches it exactly. Everything here
// marked PLACEHOLDER is mockup filler awaiting real data.

import essaysJson from '../../public/data/essays.json';

/** PLACEHOLDER: 12-month commit chart, baked into the static HTML. */
export const MONTHS = ['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'];
export const YEARS = ['2025', '2026', '2026', '2026', '2026', '2026', '2026', '2026', '2026', '2026', '2026', '2026'];
export const SITE_COMMITS = [0, 63, 277, 0, 54, 727, 32, 1, 70, 19, 0, 0];
export const APP_COMMITS = [0, 0, 0, 0, 0, 0, 0, 0, 8, 16, 0, 1];
export const CHART_MAX = 750;

/** PLACEHOLDER: weekly commit series used for the two project sparklines. */
export const TRIDENT_WEEKLY = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1431, 1577, 1327, 499, 432, 601, 2742, 1477, 661, 236];
export const SESH_WEEKLY = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 23, 43, 12, 15, 18, 65, 880, 903, 489, 143];

/** PLACEHOLDER: follower counts shown beside the social icons. */
export const SOCIAL_X = '1.2K';
export const SOCIAL_LINKEDIN = '860';
export const SOCIAL_INSTAGRAM = '640';

/** PLACEHOLDER: project card copy/version metadata. */
export const PROJECT_COUNT = '4';
export const TRIDENT_VERSION = 'v0.8.1165';

/** Inline 32×32 webp logo for the Sesh card (kept inline for zero requests). */
export const SESH_LOGO = 'data:image/webp;base64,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';

export const fmt = (n: number): string => n.toLocaleString('en-US');

export function sparkPath(series: number[]): string {
  const W = 500;
  const H = 96;
  const pad = 10;
  const smooth = series.map((_, i) => {
    const w = series.slice(Math.max(0, i - 1), i + 2);
    return w.reduce((a, b) => a + b, 0) / w.length;
  });
  const mx = Math.max(...smooth, 1);
  return smooth
    .map((v, i) => `${i ? 'L' : 'M'}${((i / (smooth.length - 1)) * W).toFixed(1)} ${(H - pad - (v / mx) * (H - pad * 2.4)).toFixed(1)}`)
    .join('');
}

export type Photo = { id: string; w: number; h: number; c: string; cap: string; place: string; f: string };

export type EssayRow = { id: string; title: string };

const allEssays = (essaysJson as { essays: Array<{ id: string; title: string; status: string; date: string }> }).essays;

/** Published essays, newest first, titled with the text before ' - '. */
export const essayRows: EssayRow[] = allEssays
  .filter((e) => e.status === 'published')
  .sort((a, b) => b.date.localeCompare(a.date))
  .map((e) => ({ id: e.id, title: e.title.split(' - ')[0] }));
