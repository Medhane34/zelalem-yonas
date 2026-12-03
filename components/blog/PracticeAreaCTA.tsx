// components/blog/PracticeAreaCTA.tsx
import Link from 'next/link';
import type { PracticeArea } from '@/config/practiceAreas';

interface PracticeAreaCTAProps {
  practiceArea?: PracticeArea;
  categoryTitle?: string;
}

export const PracticeAreaCTA = ({ practiceArea, categoryTitle }: PracticeAreaCTAProps) => {
  const areaName = practiceArea?.title ?? categoryTitle;

  return (
    <section className="mt-16 overflow-hidden rounded-2xl bg-brand-800 px-6 py-10 text-white md:px-10 md:py-12">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/60">
            Legal support
          </p>
          <h2 className="mt-2 text-2xl font-bold md:text-3xl">
            {areaName ? `Facing a ${areaName} matter?` : 'Need legal guidance?'}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-white/75">
            Speak with a lawyer before you make a decision. We advise individuals and businesses
            across Ethiopia, in confidence.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-lg bg-accent-400 px-5 py-2.5 text-sm font-semibold text-brand-900 transition-colors hover:bg-accent-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Book a consultation
          </Link>
          {practiceArea && (
            <Link
              href={practiceArea.href}
              className="inline-flex items-center justify-center rounded-lg border border-white/30 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Explore {practiceArea.title}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
};
