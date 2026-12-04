// components/team/TeamHero.tsx
"use client";
import { motion } from 'framer-motion';
import { ImageAtom } from '@/components/atoms/Image';
import { SolidButton } from '@/components/atoms/Button';
import { Link } from '@/components/atoms/Link';
import { fadeVariants } from '@/lib/motion';
import { urlFor } from '@/lib/image';
import { InitialsTile } from './InitialsTile';

interface TeamHeroProps {
  member: {
    name: string;
    photo?: {
      asset?: { url?: string } | null;
      alt?: string | null;
    } | null;
    heroStatement?: string | null;
    position?: string | null;
    /** Sanity projects this as { current } - accept both shapes. */
    slug?: string | { current?: string | null } | null;
    practiceAreas?: { area?: string | null }[] | null;
    barAdmissions?: unknown[] | null;
  };
}

export const TeamHero = ({ member }: TeamHeroProps) => {
  const photoUrl = member.photo?.asset?.url
    ? urlFor(member.photo).width(600).height(800).fit('crop').url()
    : '';

  const slug =
    typeof member.slug === 'string'
      ? member.slug
      : member.slug?.current ?? '';

  // Only send an attorney hint when we actually have a slug; otherwise a
  // "[object Object]" value ends up in the query string.
  const consultationHref = slug
    ? `/contact?attorney=${encodeURIComponent(slug)}`
    : '/contact';

  // Short credibility strip: only fields that are actually published.
  const primaryArea = (member.practiceAreas ?? [])
    .map((entry) => entry?.area)
    .filter((area): area is string => Boolean(area))[0];

  const facts = [
    member.position,
    primaryArea,
    (member.barAdmissions ?? []).length > 0
      ? `${member.barAdmissions?.length} bar admission${
          member.barAdmissions?.length === 1 ? '' : 's'
        }`
      : null,
  ].filter(Boolean) as string[];

  return (
    <motion.section
      className="relative overflow-hidden border-b border-gray-200/70 bg-background-light dark:border-gray-700/60 dark:bg-background-dark"
      variants={fadeVariants}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand-900/10 via-transparent to-gray-900/10"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-12 md:py-16 lg:py-20">
        <Link
          href="/team"
          variant="secondary"
          size="sm"
          className="mb-8 font-medium"
        >
          ← All attorneys
        </Link>

        <div className="flex flex-col items-center gap-10 lg:flex-row lg:items-start lg:gap-12">
          {/* Photo */}
          <div className="w-full max-w-xs flex-shrink-0">
            <motion.div variants={fadeVariants}>
              {photoUrl ? (
                <ImageAtom
                  src={photoUrl}
                  alt={member.photo?.alt || member.name}
                  width={400}
                  height={600}
                  priority
                  className="aspect-[3/4] w-full rounded-2xl object-cover shadow-2xl"
                />
              ) : (
                // TODO(placeholder): no Sanity photo yet - initials, not a
                // stock portrait of someone else.
                <InitialsTile
                  name={member.name}
                  className="aspect-[3/4] w-full rounded-2xl text-6xl shadow-2xl"
                />
              )}
            </motion.div>
          </div>

          {/* Text + CTA */}
          <div className="w-full text-center lg:text-left">
            <motion.h1
              variants={fadeVariants}
              className="text-3xl font-bold text-gray-900 dark:text-white md:text-4xl lg:text-5xl"
            >
              {member.name}
            </motion.h1>

            {facts.length > 0 && (
              <motion.dl
                variants={fadeVariants}
                className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-gray-600 dark:text-gray-400 lg:justify-start"
              >
                {facts.map((fact) => (
                  <dd key={fact} className="flex items-center gap-2">
                    <span
                      aria-hidden
                      className="h-1.5 w-1.5 rounded-full bg-brand-500"
                    />
                    {fact}
                  </dd>
                ))}
              </motion.dl>
            )}

            {member.heroStatement && (
              <motion.p
                variants={fadeVariants}
                className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-gray-700 dark:text-gray-300 lg:mx-0"
              >
                {member.heroStatement}
              </motion.p>
            )}

            <motion.div
              variants={fadeVariants}
              className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start"
            >
              <SolidButton
                href={consultationHref}
                color="brand"
                className="px-8 py-3 text-base font-semibold"
              >
                Schedule Consultation
              </SolidButton>
              <a
                href="/about#values"
                className="inline-flex items-center justify-center rounded-lg border-2 border-gray-300 px-8 py-3 text-base font-semibold text-gray-700 transition-colors hover:border-brand-600 hover:text-brand-600 dark:border-gray-600 dark:text-gray-300 dark:hover:border-brand-400 dark:hover:text-brand-400"
              >
                How we work
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.section>
  );
};
