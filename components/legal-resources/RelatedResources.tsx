// components/legal-resources/RelatedResources.tsx
import Link from 'next/link';
import type { LegalResourceSummary } from '@/lib/queries/legalResource';
import { getCategoryLabel, getResourceTypeMeta } from '@/lib/resources/taxonomy';
import { formatFileSize } from '@/utils/format';

interface RelatedResourcesProps {
  resources: LegalResourceSummary[];
  title?: string;
}

export const RelatedResources = ({
  resources,
  title = 'More resources',
}: RelatedResourcesProps) => {
  if (!resources.length) return null;

  return (
    <section aria-labelledby="related-resources-heading" className="mt-16">
      <div className="flex flex-wrap items-end justify-between gap-3 border-t border-gray-200 pt-8 dark:border-white/10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-text-light/50 dark:text-text-dark/50">
            Keep reading
          </p>
          <h2
            id="related-resources-heading"
            className="mt-1 text-2xl font-bold text-text-light dark:text-text-dark"
          >
            {title}
          </h2>
        </div>
        <Link
          href="/legal-resources"
          className="text-sm font-semibold text-brand-600 hover:underline dark:text-brand-400"
        >
          All resources →
        </Link>
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {resources.slice(0, 3).map((resource) => {
          const typeMeta = getResourceTypeMeta(resource.resourceType);
          const href = `/legal-resources/${resource.slug}`;

          return (
            <article
              key={resource._id}
              className="flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-card-hover dark:border-white/10 dark:bg-slate-800/60"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-600 dark:text-brand-400">
                {getCategoryLabel(resource.category) ?? 'Legal resource'}
                {typeMeta ? ` · ${typeMeta.label}` : ''}
              </p>

              <h3 className="mt-2 text-lg font-bold text-text-light dark:text-text-dark">
                <Link
                  href={href}
                  className="hover:text-brand-600 dark:hover:text-brand-400"
                >
                  {resource.title}
                </Link>
              </h3>

              {resource.description && (
                <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-text-light/70 dark:text-text-dark/70">
                  {resource.description.trim()}
                </p>
              )}

              <div className="mt-4 flex items-center justify-between text-xs text-text-light/50 dark:text-text-dark/50">
                <span>
                  {typeof resource.fileSize === 'number'
                    ? `${formatFileSize(resource.fileSize)} PDF`
                    : 'PDF'}
                </span>
                <Link
                  href={href}
                  className="font-semibold text-brand-600 hover:underline dark:text-brand-400"
                >
                  Open guide →
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
