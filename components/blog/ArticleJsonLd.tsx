// components/blog/ArticleJsonLd.tsx
import { siteConfig } from '@/config/site';

interface ArticleJsonLdProps {
  title: string;
  description?: string;
  imageUrl?: string;
  publishedAt?: string;
  updatedAt?: string;
  authorName?: string;
  /** Absolute, canonical article URL. */
  url: string;
  /** BlogPosting for articles, Article for downloadable resources. */
  schemaType?: 'BlogPosting' | 'Article';
  /** Breadcrumb section this page belongs to (defaults to the blog). */
  section?: { name: string; path: string };
}

const json = (data: unknown) =>
  JSON.stringify(data).replace(/</g, '\\u003c');

export const ArticleJsonLd = ({
  title,
  description,
  imageUrl,
  publishedAt,
  updatedAt,
  authorName,
  url,
  schemaType = 'BlogPosting',
  section = { name: 'Blog', path: '/blog' },
}: ArticleJsonLdProps) => {
  const baseUrl = siteConfig.url.replace(/\/+$/, '');

  const article = {
    '@context': 'https://schema.org',
    '@type': schemaType,
    headline: title,
    description,
    image: imageUrl ? [imageUrl] : undefined,
    ...(publishedAt ? { datePublished: publishedAt } : {}),
    dateModified: updatedAt || publishedAt || undefined,
    inLanguage: 'en',
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    author: authorName
      ? { '@type': 'Person', name: authorName }
      : { '@type': 'Organization', name: siteConfig.name },
    publisher: {
      '@type': 'Organization',
      name: 'Zelalem & Yonas Law Office',
      url: baseUrl,
    },
  };

  const breadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
      { '@type': 'ListItem', position: 2, name: section.name, item: `${baseUrl}${section.path}` },
      { '@type': 'ListItem', position: 3, name: title, item: url },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: json(article) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: json(breadcrumbs) }}
      />
    </>
  );
};
