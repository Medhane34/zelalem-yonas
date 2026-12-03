// components/legal-resources/ResourceDownloadCard.tsx
import Link from 'next/link';
import { Icon } from '@/components/atoms/Icon';
import { downloadPath } from '@/lib/resources/taxonomy';
import { formatFileSize } from '@/utils/format';

interface ResourceDownloadCardProps {
  slug: string;
  pdfUrl?: string;
  fileSize?: number;
  pages?: number;
  language?: string;
  version?: string;
}

export const ResourceDownloadCard = ({
  slug,
  pdfUrl,
  fileSize,
  pages,
  language,
  version,
}: ResourceDownloadCardProps) => {
  if (!pdfUrl) return null;

  const details = [
    ['Format', 'PDF'],
    typeof fileSize === 'number' ? ['Size', formatFileSize(fileSize)] : null,
    pages ? ['Length', `${pages} pages`] : null,
    language ? ['Language', language] : null,
    version ? ['Version', version] : null,
  ].filter(Boolean) as [string, string][];

  return (
    <section
      aria-label="Download this resource"
      className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-slate-800/60"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-text-light/50 dark:text-text-dark/50">
        Download
      </p>

      {details.length > 0 && (
        <dl className="mt-4 space-y-2 text-sm">
          {details.map(([label, value]) => (
            <div key={label} className="flex items-baseline justify-between gap-4">
              <dt className="text-text-light/60 dark:text-text-dark/60">{label}</dt>
              <dd className="font-medium text-text-light dark:text-text-dark">{value}</dd>
            </div>
          ))}
        </dl>
      )}

      <a
        href={downloadPath(slug)}
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
      >
        <Icon name="ArrowDownTrayIcon" size="sm" />
        Download PDF
      </a>

      <a
        href={pdfUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-gray-200 px-5 py-3 text-sm font-semibold text-text-light/80 transition-colors hover:border-brand-300 hover:text-brand-600 dark:border-white/15 dark:text-text-dark/80 dark:hover:border-brand-600 dark:hover:text-brand-400"
      >
        Open in new tab
        <Icon name="ArrowUpRightIcon" size="xs" />
      </a>

      <p className="mt-3 text-xs leading-relaxed text-text-light/50 dark:text-text-dark/50">
        General information only. For advice on your own matter,{' '}
        <Link
          href="/contact"
          className="font-semibold text-brand-600 hover:underline dark:text-brand-400"
        >
          speak to a lawyer
        </Link>
        .
      </p>
    </section>
  );
};
