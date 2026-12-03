// components/organisms/blog/PublicationsSection.tsx
import { client } from '@/lib/sanity';
import { getAllLegalResources } from '@/lib/queries/legalResource';
import AccentHeading from '@/components/atoms/AccentHeading';
import Link from 'next/link';
import { PublicationCard } from './PublicationCard';
import { formatFileSize, formatDate } from '@/utils/format';
import { downloadPath, getCategoryLabel } from '@/lib/resources/taxonomy';

export const PublicationsSection = async () => {
  const resources = await client.fetch(getAllLegalResources);
  const latest = resources.slice(0, 3);


  return (
    <section className="py-16 bg-background-light dark:bg-background-dark">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-12">
          <AccentHeading size="sm" gradient="linear-gradient(90deg, #4361EE 0%, #3A0CA3 100%)">
            Legal Publications & Resources
          </AccentHeading>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Access our comprehensive legal guides and resources.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {latest.map((resource: any) => (
            <PublicationCard
              key={resource._id}
              publication={{
                id: resource._id,
                title: resource.title,
                description: resource.description?.trim() ?? '',
                fileSize: formatFileSize(resource.fileSize ?? 0),
                format: 'PDF',
                category: getCategoryLabel(resource.category) ?? 'Legal resource',
                updatedDate: resource.publishedAt ? formatDate(resource.publishedAt) : 'New',
                downloadUrl: downloadPath(resource.slug),
                href: `/legal-resources/${resource.slug}`,
                thumbnail: resource.thumbnail,
                featured: Boolean(resource.featured),
              }}
            />
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Looking for more legal resources?
          </p>
          <Link
            href="/legal-resources"
            className="px-8 py-3 border-2 border-brand-600 text-brand-600 dark:text-brand-400 rounded-lg font-semibold hover:bg-brand-50 dark:hover:bg-brand-900/20 transition-colors"
          >
            View All Publications
          </Link>
        </div>
      </div>
    </section>
  );
};
