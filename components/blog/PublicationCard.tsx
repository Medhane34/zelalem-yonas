// components/blog/PublicationCard.tsx
import Link from 'next/link';
import { Icon } from '@/components/atoms/Icon';
import { SolidButton } from '@/components/atoms/Button';

export interface Publication {
  id: string | number;
  title: string;
  description: string;
  fileSize: string;
  format: string;
  category: string;
  updatedDate: string;
  downloadUrl: string;
  /** Resource page for this publication, e.g. /legal-resources/family-law-practice-manual. */
  href: string;
  thumbnail?: string;
  featured: boolean;
}

interface PublicationCardProps {
  publication: Publication;
}

export const PublicationCard = ({ publication }: PublicationCardProps) => {
  return (
    <div className="group relative h-full">
      <div className="relative flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-card transition-shadow duration-300 hover:shadow-card-hover dark:border-gray-700 dark:bg-gray-900">
        {publication.featured && (
          <div className="absolute -right-3 -top-3 z-10 rounded-full bg-yellow-500 px-3 py-1 text-xs font-semibold text-white shadow-lg">
            Featured
          </div>
        )}

        {/* Icon - Top Left Corner */}
        <div className="absolute left-4 top-4 z-10">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-100 dark:bg-brand-900/30">
            <Icon
              name="DocumentTextIcon"
              size="md"
              className="text-brand-600 dark:text-brand-400"
            />
          </div>
        </div>

        {publication.thumbnail ? (
          <div className="mb-4 mt-12 h-32 overflow-hidden rounded-xl">
            <img
              src={publication.thumbnail}
              alt=""
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        ) : (
          <div className="mt-12" />
        )}

        <div className="mb-3">
          <span className="inline-block rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-300">
            {publication.category}
          </span>
        </div>

        <h3 className="mb-3 text-xl font-bold text-gray-900 dark:text-white">
          <Link
            href={publication.href}
            className="transition-colors hover:text-brand-600 dark:hover:text-brand-400"
          >
            {publication.title}
          </Link>
        </h3>

        <p className="mb-6 flex-1 leading-relaxed text-gray-600 line-clamp-3 dark:text-gray-400">
          {publication.description}
        </p>

        <div className="mb-6 flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <Icon name="DocumentIcon" size="sm" />
              <span>{publication.format}</span>
            </div>
            <div className="flex items-center gap-1">
              <Icon name="CloudIcon" size="sm" />
              <span>{publication.fileSize}</span>
            </div>
          </div>
          <span>{publication.updatedDate}</span>
        </div>

        <div className="space-y-3">
          <SolidButton
            href={publication.href}
            color="brand"
            size="lg"
            className="w-full justify-center"
          >
            <span className="flex items-center gap-2">
              View resource
              <Icon name="ArrowRightIcon" size="sm" />
            </span>
          </SolidButton>

          <a
            href={publication.downloadUrl}
            className="flex items-center justify-center gap-2 text-sm font-semibold text-brand-600 transition-colors hover:text-brand-700 hover:underline dark:text-brand-400 dark:hover:text-brand-300"
          >
            <Icon name="ArrowDownTrayIcon" size="sm" />
            Download PDF
          </a>
        </div>

        <div className="pointer-events-none absolute inset-0 rounded-2xl border-2 border-transparent transition-all duration-300 group-hover:border-brand-300 dark:group-hover:border-brand-600" />
      </div>
    </div>
  );
};
