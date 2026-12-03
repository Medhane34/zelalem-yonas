// lib/blog/format.ts
import { extractBlockText } from './toc';

const WORDS_PER_MINUTE = 200;

/** "Nov 4, 2025" — empty string when the value is missing or invalid. */
export const formatDate = (value?: string): string => {
  if (!value) return '';

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
};

/** Estimated read time in whole minutes (never below 1). */
export const getReadingTime = (blocks: unknown): number => {
  if (!Array.isArray(blocks)) return 1;

  const words = blocks.reduce((total, block) => {
    const text = extractBlockText(
      (block as { children?: unknown } | null)?.children ?? '',
    );
    const count = text.trim().split(/\s+/).filter(Boolean).length;
    return total + count;
  }, 0);

  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
};
