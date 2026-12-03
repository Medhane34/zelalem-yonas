// components/blog/PortableTextRenderer.tsx
'use client';
import { useMemo } from 'react';
import { PortableText } from '@portabletext/react';
import type { PortableTextComponents } from '@portabletext/react';
import Image from 'next/image';
import Link from 'next/link';
import { urlFor } from '@/lib/image';
import { extractBlockText, slugify } from '@/lib/blog/toc';

const headingClasses: Record<1 | 2 | 3, string> = {
  1: 'text-3xl font-bold my-8',
  2: 'text-2xl font-bold my-6',
  3: 'text-xl font-semibold my-5',
};

const makeHeading = (level: 1 | 2 | 3, headingIds?: Record<string, string>) => {
  const Tag = (['h1', 'h2', 'h3'] as const)[level - 1];

  return function Heading({ value, children }: any) {
    const text = extractBlockText(children).replace(/\s+/g, ' ').trim();
    // Same ids the TOC was built from (via _key), with the same fallback slug.
    const id = headingIds?.[value?._key] || slugify(text) || 'section';

    return (
      <Tag id={id} className={`${headingClasses[level]} scroll-mt-28 group`}>
        {children}
        <a
          href={`#${id}`}
          aria-hidden="true"
          tabIndex={-1}
          className="ml-2 text-brand-600 opacity-0 transition-opacity group-hover:opacity-100"
        >
          #
        </a>
      </Tag>
    );
  };
};

const buildComponents = (
  headingIds?: Record<string, string>,
): PortableTextComponents => ({
  types: {
    image: ({ value }: any) => {
      // Safety first
      if (!value?.asset?._ref) {
        console.warn('Missing image asset', value);
        return null;
      }

      const imgUrl = urlFor(value)
        .width(800)
        .height(600)
        .fit('max')
        .auto('format')
        .url();

      if (!imgUrl) {
        console.warn('Failed to generate image URL', value);
        return null;
      }

      return (
        <figure className="my-8">
          <Image
            src={imgUrl}
            alt={value.alt || 'Blog image'}
            width={800}
            height={600}
            className="rounded-lg shadow-md w-full h-auto"
            sizes="(max-width: 768px) 100vw, 800px"
            priority={false}
          />
          {value.caption && (
            <figcaption className="text-center text-sm text-muted-foreground mt-2">
              {value.caption}
            </figcaption>
          )}
        </figure>
      );
    },
  },
  marks: {
    link: ({ value, children }: any) => {
      const href = value?.href || '#';
      const isExternal = href.startsWith('http');
      return (
        <Link
          href={href}
          {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          className="text-brand-600 hover:underline"
        >
          {children}
        </Link>
      );
    },
  },
  block: {
    h1: makeHeading(1, headingIds),
    h2: makeHeading(2, headingIds),
    h3: makeHeading(3, headingIds),
    normal: ({ children }: any) => <p className="my-4 leading-relaxed">{children}</p>,
  },
  list: {
    bullet: ({ children }: any) => <ul className="ml-6 list-disc space-y-2 my-4">{children}</ul>,
    number: ({ children }: any) => <ol className="ml-6 list-decimal space-y-2 my-4">{children}</ol>,
  },
});

interface PortableTextRendererProps {
  content: any;
  /** `_key` → final heading id, from `buildToc`. */
  headingIds?: Record<string, string>;
}

export const PortableTextRenderer = ({ content, headingIds }: PortableTextRendererProps) => {
  const components = useMemo(() => buildComponents(headingIds), [headingIds]);

  if (!content || !Array.isArray(content) || content.length === 0) {
    return <p className="text-muted-foreground italic">No content available.</p>;
  }

  return <PortableText value={content} components={components} />;
};
