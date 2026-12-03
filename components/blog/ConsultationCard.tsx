// components/blog/ConsultationCard.tsx
import Link from 'next/link';
import type { PracticeArea } from '@/config/practiceAreas';

interface ConsultationCardProps {
  practiceArea?: PracticeArea;
  categoryTitle?: string;
}

export const ConsultationCard = ({ practiceArea, categoryTitle }: ConsultationCardProps) => {
  const areaName = practiceArea?.title ?? categoryTitle;

  return (
    <section className="rounded-2xl border border-brand-100 bg-brand-50/70 p-6 dark:border-brand-800 dark:bg-brand-900/20">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-700/70 dark:text-brand-300/70">
        Need legal advice?
      </p>

      <h2 className="mt-2 text-lg font-bold text-text-light dark:text-text-dark">
        {areaName ? `Talk to our ${areaName} team` : 'Talk to our team'}
      </h2>

      <p className="mt-2 text-sm leading-relaxed text-text-light/70 dark:text-text-dark/70">
        A short, confidential conversation is often the fastest way to know where you stand.
      </p>

      <Link
        href="/contact"
        className="mt-4 inline-flex w-full items-center justify-center rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
      >
        Book a consultation
      </Link>

      {practiceArea && (
        <Link
          href={practiceArea.href}
          className="mt-3 inline-flex text-sm font-semibold text-brand-600 hover:underline dark:text-brand-400"
        >
          Explore {practiceArea.title} →
        </Link>
      )}
    </section>
  );
};
