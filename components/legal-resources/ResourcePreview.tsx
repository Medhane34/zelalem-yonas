// components/legal-resources/ResourcePreview.tsx
import { downloadPath } from '@/lib/resources/taxonomy';

interface ResourcePreviewProps {
  slug: string;
  title: string;
  pdfUrl?: string;
}

export const ResourcePreview = ({ slug, title, pdfUrl }: ResourcePreviewProps) => {
  if (!pdfUrl) return null;

  return (
    <section aria-labelledby="resource-preview-heading">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-text-light/50 dark:text-text-dark/50">
            Preview
          </p>
          <h2
            id="resource-preview-heading"
            className="mt-1 text-xl font-bold text-text-light dark:text-text-dark"
          >
            Read it here
          </h2>
        </div>
        <a
          href={pdfUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-semibold text-brand-600 hover:underline dark:text-brand-400"
        >
          Open the PDF →
        </a>
      </div>

      <div className="mt-4 overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 dark:border-white/10 dark:bg-slate-800/60">
        <object
          data={`${pdfUrl}#view=FitH`}
          type="application/pdf"
          aria-label={`Preview of ${title}`}
          className="h-[520px] w-full"
        >
          <div className="p-6 text-sm text-text-light/70 dark:text-text-dark/70">
            <p>Your browser cannot show the PDF inline.</p>
            <p className="mt-2">
              <a
                href={pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-brand-600 hover:underline dark:text-brand-400"
              >
                Open the PDF
              </a>{' '}
              or{' '}
              <a
                href={downloadPath(slug)}
                className="font-semibold text-brand-600 hover:underline dark:text-brand-400"
              >
                download it
              </a>
              .
            </p>
          </div>
        </object>
      </div>

      <p className="mt-2 text-xs text-text-light/50 dark:text-text-dark/50">
        Inline previews are not available on every phone — the PDF opens in a new tab instead.
      </p>
    </section>
  );
};
