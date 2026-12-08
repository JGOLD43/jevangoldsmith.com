// Text helpers for the standalone essay pages. These mirror the extraction
// logic in the approved mockup's build script (src/build.cjs) exactly so the
// rendered prose is word-for-word identical:
//   - <li> becomes a bullet line
//   - </p>, </li>, </ul>, </ol>, closing headings and <br> become line breaks
//   - remaining tags are stripped and &nbsp; becomes a space
//   - reading time = words / 230, rounded, minimum 1 minute
//   - title is the text before ' - '; subtitle is `subtitle` or the text after
//     ' - ', with a trailing period removed.

// Escape exactly like the mockup's esc(): & < > " (apostrophes untouched).
// This keeps the generated body byte-identical to the approved pages.
function escapeHtml(value: string): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** Split an essay's HTML content into trimmed paragraph/bullet lines. */
export function extractEssayParagraphs(content: string): string[] {
  const text = String(content ?? '')
    .replace(/<li[^>]*>/g, '\n\u2022 ')
    .replace(/<\/(p|li|ul|ol|h\d)>|<br\s*\/?>/g, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ');
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}

/** Reading time in whole minutes (words / 230, rounded, min 1). */
export function essayReadingMinutes(paragraphs: string[]): number {
  const words = paragraphs.join(' ').split(/\s+/).length;
  return Math.max(1, Math.round(words / 230));
}

/** Title is the text before ' - ' in the stored title. */
export function essayTitle(title: string): string {
  return String(title ?? '').split(' - ')[0];
}

/**
 * Subtitle is the `subtitle` field, else the text after ' - ' in the title.
 * A trailing period is stripped because the template re-adds it.
 */
export function essaySubtitle(title: string, subtitle?: string | null): string {
  const raw = String(subtitle || String(title ?? '').split(' - ')[1] || '');
  return raw.replace(/\.$/, '');
}

/** "Jun 5, 2024" — US short date, UTC so the day never drifts. */
export function formatUsDate(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00Z`);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC'
  });
}

/**
 * Render the article body. Consecutive bullet lines are wrapped in a single
 * <ul>, matching the mockup's regex grouping.
 */
export function renderEssayBody(paragraphs: string[]): string {
  const parts: string[] = [];
  let listOpen = false;
  for (const line of paragraphs) {
    if (line.startsWith('\u2022 ')) {
      if (!listOpen) {
        parts.push('<ul>');
        listOpen = true;
      }
      parts.push(`<li>${escapeHtml(line.slice(2))}</li>`);
    } else {
      if (listOpen) {
        parts.push('</ul>');
        listOpen = false;
      }
      parts.push(`<p>${escapeHtml(line)}</p>`);
    }
  }
  if (listOpen) parts.push('</ul>');
  return parts.join('');
}
