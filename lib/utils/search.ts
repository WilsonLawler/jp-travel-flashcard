/**
 * Normalize string for fuzzy match: lowercase, trim, collapse full-width to half-width.
 */
function normalize(s: string): string {
  return s
    .trim()
    .toLowerCase()
    .replace(/[\uff01-\uff5e]/g, (ch) =>
      String.fromCharCode(ch.charCodeAt(0) - 0xfee0)
    );
}

export interface PhraseLike {
  zh: string;
  ja: string;
  romaji: string;
  note?: string;
}

/**
 * Returns true if the phrase matches the query (zh, ja, romaji, note).
 * Fuzzy: includes, case-insensitive, full-width treated as half-width.
 */
export function matchPhrase(phrase: PhraseLike, query: string): boolean {
  if (!query.trim()) return true;
  const q = normalize(query);
  const zh = normalize(phrase.zh);
  const ja = normalize(phrase.ja);
  const romaji = normalize(phrase.romaji);
  const note = phrase.note ? normalize(phrase.note) : "";
  return zh.includes(q) || ja.includes(q) || romaji.includes(q) || note.includes(q);
}

/**
 * Filter array of phrases by search query.
 */
export function filterPhrases<T extends PhraseLike>(phrases: T[], query: string): T[] {
  return phrases.filter((p) => matchPhrase(p, query));
}
