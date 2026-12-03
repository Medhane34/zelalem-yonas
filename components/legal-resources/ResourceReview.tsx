// components/legal-resources/ResourceReview.tsx
import { formatDate } from '@/utils/format';

interface ResourceReviewProps {
  name?: string;
  date?: string;
}

const initialsOf = (name: string): string =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

export const ResourceReview = ({ name, date }: ResourceReviewProps) => {
  if (!name) return null;

  return (
    <section
      aria-label="Review status"
      className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-slate-800/60"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-text-light/50 dark:text-text-dark/50">
        Reviewed
      </p>

      <div className="mt-3 flex items-center gap-3">
        <span
          aria-hidden="true"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-600 text-sm font-semibold text-white"
        >
          {initialsOf(name)}
        </span>
        <div className="min-w-0">
          <p className="font-semibold text-text-light dark:text-text-dark">{name}</p>
          <p className="text-xs text-text-light/60 dark:text-text-dark/60">
            Attorney, Zelalem &amp; Yonas Law Office
          </p>
        </div>
      </div>

      <p className="mt-3 text-xs leading-relaxed text-text-light/60 dark:text-text-dark/60">
        {date
          ? `Last reviewed ${formatDate(date)}.`
          : 'Reviewed by our attorneys before publication.'}{' '}
        Ethiopian law changes, so check the date before you rely on a guide.
      </p>
    </section>
  );
};
