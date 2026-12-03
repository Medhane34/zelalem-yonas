// lib/blog/toc.ts
// Single source of truth for heading ids, shared by the blog page (TOC) and
// PortableTextRenderer (rendered headings) so every TOC link resolves.

export interface TocItem {
  id: string;
  title: string;
  level: 1 | 2 | 3;
}

export const TOC_HEADING_STYLES = ['h1', 'h2', 'h3'] as const;

/**
 * Recursively pull plain text out of Portable Text children.
 * Handles spans, nested marks (bold/link/italic) and React-style nodes.
 */
export const extractBlockText = (node: unknown): string => {
  if (node === null || node === undefined) return '';
  if (typeof node === 'string') return node;
  if (typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map((child) => extractBlockText(child)).join('');
  if (typeof node === 'object') {
    const value = node as {
      text?: string;
      props?: { children?: unknown };
      children?: unknown;
    };
    if (typeof value.text === 'string') return value.text;
    return extractBlockText(value.props?.children ?? value.children ?? '');
  }
  return '';
};

/** Canonical heading slug — the one transform used everywhere. */
export const slugify = (text: string): string =>
  text
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

interface PortableTextBlock {
  _key?: string;
  _type?: string;
  style?: string;
  children?: unknown;
}

export interface BuiltToc {
  toc: TocItem[];
  /** Maps a block `_key` to its final (de-duplicated) heading id. */
  idByKey: Record<string, string>;
}

export const buildToc = (
  blocks: unknown,
  styles: readonly string[] = TOC_HEADING_STYLES,
): BuiltToc => {
  const toc: TocItem[] = [];
  const idByKey: Record<string, string> = {};
  const used = new Map<string, number>();

  if (!Array.isArray(blocks)) return { toc, idByKey };

  for (const raw of blocks) {
    const block = raw as PortableTextBlock;
    if (!block || block._type !== 'block' || typeof block.style !== 'string') continue;
    if (!styles.includes(block.style)) continue;

    const title = extractBlockText(block.children).replace(/\s+/g, ' ').trim();
    if (!title) continue;

    const base = slugify(title) || 'section';
    const count = used.get(base) ?? 0;
    used.set(base, count + 1);
    const id = count === 0 ? base : `${base}-${count + 1}`;

    toc.push({ id, title, level: Number(block.style.slice(1)) as 1 | 2 | 3 });
    if (block._key) idByKey[block._key] = id;
  }

  return { toc, idByKey };
};
