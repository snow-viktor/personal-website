import { isCjkChar } from './cjk';

export { isCjkChar };

export const CJK_THRESHOLD = 0.3;
export const CJK_READING_SPEED = 500;
export const LATIN_READING_SPEED = 200;
export const TRUNCATE_CJK = 125;
export const TRUNCATE_LATIN = 250;

export interface StripOptions {
  // Separator for source line breaks; a space by default. Verse excerpts use
  // a full-width slash: one for a line break, two for a paragraph break.
  lineBreak?: string;
}

function isCjkDominant(text: string): boolean {
  let cjk = 0;
  let total = 0;
  for (const ch of text) {
    if (ch === ' ' || ch === '\n') continue;
    total++;
    if (isCjkChar(ch.charCodeAt(0))) cjk++;
  }
  return total > 0 && cjk / total > CJK_THRESHOLD;
}

function stripMath(text: string): string {
  return text
    .replace(/\$\$[\s\S]*?\$\$/g, ' ')
    .replace(/(?<!\$)\$(?!\$)([^$\n]+?)(?<!\$)\$(?!\$)/g, ' ');
}

function stripFrontmatter(text: string): string {
  return text.replace(/^---\s*\n[\s\S]*?\n---\s*\n?/, '');
}

function stripFencedBlocks(text: string): string {
  return text
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/~~~[\s\S]*?~~~/g, ' ');
}

function stripHtml(text: string): string {
  return text
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<\/?[A-Za-z][^<>]*?\/?>/g, ' ');
}

export function stripMarkdown(text: string, options: StripOptions = {}): string {
  const withoutAutolink = stripFencedBlocks(stripFrontmatter(stripMath(text))).replace(
    /<(https?:[^>\s]+)>/g,
    '$1'
  );
  const lines = stripHtml(withoutAutolink)
    .replace(/^\s{0,3}import\s.+$/gm, '')
    .replace(/^\s{0,3}export\s.+$/gm, '')
    .replace(/^(\s{0,3}\[[^\]]+\]:\s*\S+.*)$/gm, '')
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, '$1')
    .replace(/!\[([^\]]*)\]\[[^\]]*\]/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\[([^\]]+)\]\[[^\]]*\]/g, '$1')
    .replace(/\[!(?:NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]/gi, '')
    .replace(/^\s{0,3}>\s?/gm, '')
    .replace(/^\s{0,3}#{1,6}\s+/gm, '')
    .replace(/^\s*[-|*_: \t]+$/gm, '')
    .replace(/^\s{0,3}(?:[-*+]|\d+[.)])\s+(?:\[[ xX]\]\s*)?/gm, '')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/`+/g, '')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/__([^_]+)__/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/(?<!\w)_([^_]+)_(?!\w)/g, '$1')
    .replace(/~~([^~]+)~~/g, '$1')
    .replace(/==([^=]+)==/g, '$1')
    .replace(/\[\^[^\]]*\]/g, '')
    .replace(/\|/g, ' ')
    .split('\n')
    .map((line) => line.replace(/[ \t\u3000]+/g, ' ').trim());

  // A single newline is a line break; a blank line is a paragraph break.
  // Verse keeps them distinct (／ vs ／／); the default space separator lets
  // both collapse to one space in the whitespace pass below.
  const separator = options.lineBreak ?? ' ';
  let out = '';
  let paragraphBreak = false;
  for (const line of lines) {
    if (!line) {
      if (out) paragraphBreak = true;
      continue;
    }
    if (paragraphBreak) {
      out += separator + separator;
      paragraphBreak = false;
    } else if (out) {
      out += separator;
    }
    out += line;
  }
  return out.replace(/\s+/g, ' ').trim();
}

export function stripForReading(text: string): string {
  return stripMarkdown(text);
}

export function truncate(text: string, length?: number, options?: StripOptions): string {
  const plain = stripMarkdown(text);
  const limit = length ?? (isCjkDominant(plain) ? TRUNCATE_CJK : TRUNCATE_LATIN);
  const stripped = options?.lineBreak ? stripMarkdown(text, options) : plain;
  if (stripped.length <= limit) return stripped;
  let cut = stripped.slice(0, limit);
  // A dangling separator before the ellipsis would read as an extra line.
  // Strip the whole trailing run so ／／ never degrades into a lone ／.
  if (options?.lineBreak) {
    while (cut.endsWith(options.lineBreak)) {
      cut = cut.slice(0, -options.lineBreak.length);
    }
  }
  return cut + '…';
}

export function isChineseVerse(tags: string[] = [], body: string = ''): boolean {
  return tags.includes('free verse') && isCjkDominant(stripMarkdown(body));
}

// Shared excerpt for article cards, the RSS feed, and article meta tags, so
// verse line breaks (／) and paragraph breaks (／／) read the same everywhere.
export function articleSummary(body: string, tags: string[] = []): string {
  const options = isChineseVerse(tags, body) ? { lineBreak: '／' } : undefined;
  return truncate(body, undefined, options);
}

export function countWords(text: string): number {
  const stripped = stripMarkdown(text);
  let count = 0;
  const chars = [...stripped];
  let i = 0;
  while (i < chars.length) {
    if (isCjkChar(chars[i].charCodeAt(0))) {
      count++;
      i++;
    } else if (chars[i].trim()) {
      while (i < chars.length && chars[i].trim()) {
        if (isCjkChar(chars[i].charCodeAt(0))) break;
        i++;
      }
      count++;
    } else {
      i++;
    }
  }
  return count;
}

export function computeReadingTime(body: string): number {
  const wordCount = countWords(body);
  const stripped = stripForReading(body);
  const cjkCount = [...stripped].filter((ch) => isCjkChar(ch.charCodeAt(0))).length;
  const totalChars = stripped.replace(/\s/g, '').length || 1;
  const isCjkDominant = cjkCount / totalChars > CJK_THRESHOLD;
  return Math.max(1, Math.round(wordCount / (isCjkDominant ? CJK_READING_SPEED : LATIN_READING_SPEED)));
}

export function formatDate(date: Date): string {
  return dateFormatter.format(date);
}

const dateFormatter = new Intl.DateTimeFormat('zh-TW', {
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});