// components/team/OtherAttorneysSection.tsx
"use client";

import { motion } from "framer-motion";
import { staggerContainer } from "@/lib/motion";
import { ImageAtom } from "@/components/atoms/Image";
import { Link } from "@/components/atoms/Link";
import type { TeamDirectoryMember } from "@/lib/queries/team";
import MainHeadline from "@/components/atoms/MainHeadline";
import { InitialsTile } from "./InitialsTile";

interface OtherAttorneysSectionProps {
  members: TeamDirectoryMember[];
}

export const OtherAttorneysSection = ({
  members,
}: OtherAttorneysSectionProps) => {
  // The page filters out the current profile already; nothing left means no strip.
  if (members.length === 0) return null;

  return (
    <section className="border-t border-gray-200/70 bg-white py-16 dark:border-gray-700/60 dark:bg-gray-900 md:py-20">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="mb-10 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
          <MainHeadline gradientStyle="partial" size="md" align="left" className="mb-0">
            Other Attorneys
          </MainHeadline>
          <Link href="/team" variant="accent" size="sm" className="font-semibold">
            View the whole team →
          </Link>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {members.map((member) => {
            const photoUrl = member.photo?.asset?.url;
            return (
              <Link
                key={member._id ?? member.slug ?? member.name}
                href={`/team/${member.slug}`}
                variant="secondary"
                size="base"
                className="group flex items-center gap-4 rounded-2xl border border-gray-200 p-4 no-underline transition-all duration-200 hover:border-brand-300 hover:shadow-md dark:border-gray-700 dark:hover:border-brand-600"
              >
                {photoUrl ? (
                  <ImageAtom
                    src={photoUrl}
                    alt={member.photo?.alt || `Portrait of ${member.name}`}
                    width={56}
                    height={56}
                    className="h-14 w-14 flex-shrink-0 rounded-full object-cover"
                  />
                ) : (
                  <InitialsTile
                    name={member.name}
                    className="h-14 w-14 flex-shrink-0"
                    textClassName="text-sm"
                  />
                )}
                <span className="min-w-0">
                  <span className="block truncate text-sm font-bold text-gray-900 dark:text-white">
                    {member.name}
                  </span>
                  {member.position && (
                    <span className="block truncate text-xs text-gray-500 dark:text-gray-400">
                      {member.position}
                    </span>
                  )}
                </span>
              </Link>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
