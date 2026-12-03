// app/legal-resources/page.tsx
import { Metadata } from 'next';
import Link from 'next/link';
import { client } from '@/lib/sanity';
import { getAllLegalResources, type LegalResourceSummary } from '@/lib/queries/legalResource';
import AccentHeading from '@/components/atoms/AccentHeading';
import { Icon } from '@/components/atoms/Icon';
import { PublicationCard } from '@/components/blog/PublicationCard';
import { downloadPath, getCategoryLabel } from '@/lib/resources/taxonomy';
import { formatDate, formatFileSize } from '@/utils/format';

// A guide published in Studio appears without a redeploy.
export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Legal Resources | Zelalem & Yonas Law Office',
  description:
    'Download free legal guides, templates, and publications from our Addis Ababa law firm.',
  alternates: { canonical: '/legal-resources' },
  openGraph: {
    title: 'Legal Resources | Zelalem & Yonas Law Office',
    description: 'Free legal guides and publications from our attorneys in Addis Ababa.',
  },
};

export default async function LegalResourcesPage() {
  const resources = await client.fetch<LegalResourceSummary[]>(getAllLegalResources);

  return (
    <section className="py-16 bg-background-light dark:bg-background-dark">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-10">
          <AccentHeading size="sm" gradient="linear-gradient(90deg, #4361EE 0%, #3A0CA3 100%)">
            Legal Publications & Resources
          </AccentHeading>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mt-4">
            Access our comprehensive legal guides and resources. Download our latest publications to
            stay informed.
          </p>
        </div>

        {/* Who writes and reviews the library */}
        <div className="mb-10 flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-slate-800/60 sm:flex-row sm:items-start">
          <Icon
            name="ShieldCheckIcon"
            size="lg"
            className="text-brand-600 dark:text-brand-400"
          />
          <div>
            <p className="font-semibold text-gray-900 dark:text-white">
              Prepared and reviewed by our attorneys
            </p>
            <p className="mt-1 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
              Every guide is written by the lawyers at Zelalem &amp; Yonas Law Office in Addis Ababa
              and reviewed before it is published. They are general information, not legal advice.
            </p>
          </div>
        </div>

        {resources.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {resources.map((resource) => {
              const slug = resource.slug;
              const updated = resource.lastReviewedAt || resource.publishedAt;

              return (
                <PublicationCard
                  key={resource._id}
                  publication={{
                    id: resource._id,
                    title: resource.title,
                    description: resource.description?.trim() ?? '',
                    fileSize: formatFileSize(resource.fileSize ?? 0),
                    format: 'PDF',
                    category: getCategoryLabel(resource.category) ?? 'Legal resource',
                    updatedDate: updated ? formatDate(updated) : 'New',
                    downloadUrl: downloadPath(slug),
                    href: `/legal-resources/${slug}`,
                    thumbnail: resource.thumbnail,
                    featured: Boolean(resource.featured),
                  }}
                />
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white/60 px-6 py-16 text-center dark:border-white/15 dark:bg-slate-800/30">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gray-500 dark:text-gray-400">
              Coming soon
            </p>
            <h2 className="mt-3 text-2xl font-bold text-gray-900 dark:text-white">
              No guides published yet
            </h2>
            <p className="mx-auto mt-3 max-w-md text-gray-600 dark:text-gray-400">
              We are preparing the first resources. Tell us which guide would help you and we will
              write it.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex font-semibold text-brand-600 hover:underline dark:text-brand-400"
            >
              Ask us for a guide →
            </Link>
          </div>
        )}

        <p className="mt-12 text-center text-sm text-gray-600 dark:text-gray-400">
          Cannot find what you need?{' '}
          <Link
            href="/contact"
            className="font-semibold text-brand-600 hover:underline dark:text-brand-400"
          >
            Ask us for a specific guide →
          </Link>
        </p>
      </div>
    </section>
  );
}
