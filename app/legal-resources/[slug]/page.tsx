// app/legal-resources/[slug]/page.tsx
import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PortableTextRenderer } from '@/components/blog/PortableTextRenderer';
import { PracticeAreaCTA } from '@/components/blog/PracticeAreaCTA';
import { ArticleDisclaimer } from '@/components/blog/ArticleDisclaimer';
import { ArticleJsonLd } from '@/components/blog/ArticleJsonLd';
import { ShareBar } from '@/components/blog/ShareBar';
import { ResourceDownloadCard } from '@/components/legal-resources/ResourceDownloadCard';
import { ResourcePreview } from '@/components/legal-resources/ResourcePreview';
import { ResourceReview } from '@/components/legal-resources/ResourceReview';
import { RelatedResources } from '@/components/legal-resources/RelatedResources';
import { client } from '@/lib/sanity';
import {
  getLegalResourceBySlug,
  getLegalResourceSlugs,
  getRelatedLegalResources,
  type LegalResource,
} from '@/lib/queries/legalResource';
import {
  getCategoryLabel,
  getPracticeAreaForCategory,
  getResourceTypeMeta,
} from '@/lib/resources/taxonomy';
import { siteConfig } from '@/config/site';
import { formatDate, formatFileSize } from '@/utils/format';

// Refresh from Sanity without a redeploy; new slugs render on demand.
export const revalidate = 300;

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await client.fetch<string[]>(getLegalResourceSlugs);
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const resource = await client.fetch<LegalResource | null>(getLegalResourceBySlug, { slug });

  if (!resource) return { title: 'Resource Not Found' };

  const description = resource.description?.trim();

  return {
    title: `${resource.title} | Legal Resources`,
    description,
    alternates: { canonical: `/legal-resources/${slug}` },
    openGraph: {
      type: 'article',
      title: resource.title,
      description,
      publishedTime: resource.publishedAt,
      modifiedTime: resource.lastReviewedAt || resource.publishedAt,
      images: resource.thumbnail ? [resource.thumbnail] : undefined,
    },
  };
}

const chipBrand =
  'inline-flex items-center rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 transition-colors hover:border-brand-300 hover:text-brand-800 dark:border-brand-700/50 dark:bg-brand-900/30 dark:text-brand-300';
const chipNeutral =
  'inline-flex items-center rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-semibold text-text-light/70 dark:border-white/15 dark:bg-white/5 dark:text-text-dark/70';
const chipAccent =
  'inline-flex items-center rounded-full bg-accent-100 px-3 py-1 text-xs font-semibold text-accent-700 dark:bg-accent-900/30 dark:text-accent-300';
const eyebrow =
  'text-xs font-semibold uppercase tracking-[0.14em] text-text-light/50 dark:text-text-dark/50';

export default async function LegalResourcePage({ params }: Props) {
  const { slug } = await params;
  const resource = await client.fetch<LegalResource | null>(getLegalResourceBySlug, { slug });

  if (!resource) notFound();

  const categoryLabel = getCategoryLabel(resource.category);
  const typeMeta = getResourceTypeMeta(resource.resourceType);
  const practiceArea = getPracticeAreaForCategory(resource.category);
  const related = await getRelatedLegalResources(resource);
  const description = resource.description?.trim();
  const hasOverview = Boolean(resource.overview?.length);

  const baseUrl = siteConfig.url.replace(/\/+$/, '');
  const canonicalUrl = `${baseUrl}/legal-resources/${slug}`;

  const metaItems = [
    typeof resource.fileSize === 'number' ? formatFileSize(resource.fileSize) : null,
    resource.pages ? `${resource.pages} pages` : null,
    resource.language ?? null,
    resource.version ? `Version ${resource.version}` : null,
    resource.publishedAt ? `Published ${formatDate(resource.publishedAt)}` : null,
  ].filter(Boolean) as string[];

  return (
    <>
      <ArticleJsonLd
        schemaType="Article"
        section={{ name: 'Legal Resources', path: '/legal-resources' }}
        title={resource.title}
        description={description}
        imageUrl={resource.thumbnail}
        publishedAt={resource.publishedAt}
        updatedAt={resource.lastReviewedAt}
        authorName={resource.reviewedBy?.name}
        url={canonicalUrl}
      />

      <div className="container mx-auto max-w-6xl px-4 py-12">
        <nav aria-label="Breadcrumb" className="text-sm text-text-light/60 dark:text-text-dark/60">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-brand-600 dark:hover:text-brand-400">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link
                href="/legal-resources"
                className="hover:text-brand-600 dark:hover:text-brand-400"
              >
                Legal Resources
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="truncate max-w-[18rem] font-medium text-text-light dark:text-text-dark">
              {resource.title}
            </li>
          </ol>
        </nav>

        <header className="mt-6 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            {categoryLabel &&
              (practiceArea ? (
                <Link href={practiceArea.href} className={chipBrand}>
                  {categoryLabel}
                </Link>
              ) : (
                <span className={chipBrand}>{categoryLabel}</span>
              ))}
            {typeMeta && <span className={chipNeutral}>{typeMeta.label}</span>}
            {resource.featured && <span className={chipAccent}>Featured</span>}
          </div>

          <h1 className="mt-4 text-3xl font-bold text-gray-900 dark:text-white md:text-4xl">
            {resource.title}
          </h1>

          {description && (
            <p className="mt-4 text-lg leading-relaxed text-gray-600 dark:text-gray-400">
              {description}
            </p>
          )}

          {metaItems.length > 0 && (
            <ul className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-gray-500 dark:text-gray-400">
              {metaItems.map((item) => (
                <li key={item} className="flex items-center gap-1.5">
                  <span aria-hidden="true" className="h-1 w-1 rounded-full bg-current" />
                  {item}
                </li>
              ))}
            </ul>
          )}
        </header>

        <div className="mt-10 grid gap-10 lg:grid-cols-3">
          <aside className="order-1 lg:order-2 lg:col-span-1">
            <div className="space-y-6 lg:sticky lg:top-24">
              <ResourceDownloadCard
                slug={slug}
                pdfUrl={resource.pdfUrl}
                fileSize={resource.fileSize}
                pages={resource.pages}
                language={resource.language}
                version={resource.version}
              />

              <ResourceReview name={resource.reviewedBy?.name} date={resource.lastReviewedAt} />

              <section
                aria-label="Share this resource"
                className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-slate-800/60"
              >
                <p className={eyebrow}>Share</p>
                <ShareBar url={canonicalUrl} title={resource.title} className="mt-3" />
              </section>
            </div>
          </aside>

          <div className="order-2 lg:order-1 lg:col-span-2">
            <ResourcePreview slug={slug} pdfUrl={resource.pdfUrl} title={resource.title} />

            {hasOverview ? (
              <div className="prose prose-lg dark:prose-invert mt-10 max-w-none">
                <PortableTextRenderer content={resource.overview} />
              </div>
            ) : (
              <section className="mt-8 rounded-2xl border border-dashed border-gray-300 bg-white/60 p-6 dark:border-white/15 dark:bg-slate-800/30">
                <p className={eyebrow}>Inside this guide</p>
                <h2 className="mt-2 text-xl font-bold text-text-light dark:text-text-dark">
                  The full text lives in the PDF
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-text-light/70 dark:text-text-dark/70">
                  We have not published a written summary for this guide yet. Preview it above, or
                  download the PDF to read it in full.
                  {resource.pages ? ` It runs to ${resource.pages} pages.` : ''}
                </p>
                {resource.pdfUrl && (
                  <a
                    href={resource.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:underline dark:text-brand-400"
                  >
                    Open the PDF →
                  </a>
                )}
              </section>
            )}

            {resource.keyTakeaways?.length ? (
              <section aria-labelledby="key-takeaways-heading" className="mt-10">
                <h2
                  id="key-takeaways-heading"
                  className="text-xl font-bold text-text-light dark:text-text-dark"
                >
                  Key takeaways
                </h2>
                <ul className="mt-4 space-y-2">
                  {resource.keyTakeaways.map((takeaway) => (
                    <li
                      key={takeaway}
                      className="flex gap-2 text-sm leading-relaxed text-text-light/80 dark:text-text-dark/80"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500"
                      />
                      {takeaway}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            <div className="mt-10 text-sm">
              <Link
                href="/legal-resources"
                className="flex items-center gap-1 text-brand-600 hover:underline dark:text-brand-400"
              >
                ← Back to all resources
              </Link>
            </div>
          </div>
        </div>

        <RelatedResources
          resources={related}
          title={categoryLabel ? `More in ${categoryLabel}` : 'More resources'}
        />

        <PracticeAreaCTA practiceArea={practiceArea} categoryTitle={categoryLabel} />

        <ArticleDisclaimer
          kind="guide"
          authorName={resource.reviewedBy?.name}
          categoryTitle={categoryLabel}
        />
      </div>
    </>
  );
}
