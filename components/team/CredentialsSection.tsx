// components/team/CredentialsSection.tsx
"use client";

import { motion } from "framer-motion";
import {
  BookOpenIcon,
  IdentificationIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";
import { fadeVariants } from "@/lib/motion";
import MainHeadline from "@/components/atoms/MainHeadline";

// Sanity may store these as plain strings or as small objects; normalise both.
type Entry = string | { name?: string | null; title?: string | null };

interface CredentialsSectionProps {
  barAdmissions?: Entry[] | null;
  publications?: Entry[] | null;
  community?: Entry[] | null;
}

const toText = (entry: Entry): string | null => {
  if (typeof entry === "string") return entry.trim() || null;
  return (entry?.name ?? entry?.title ?? "").trim() || null;
};

export const CredentialsSection = ({
  barAdmissions,
  publications,
  community,
}: CredentialsSectionProps) => {
  const groups = [
    {
      title: "Bar Admissions",
      icon: IdentificationIcon,
      items: (barAdmissions ?? []).map(toText).filter(Boolean) as string[],
    },
    {
      title: "Publications",
      icon: BookOpenIcon,
      items: (publications ?? []).map(toText).filter(Boolean) as string[],
    },
    {
      title: "Community & Pro Bono",
      icon: UserGroupIcon,
      items: (community ?? []).map(toText).filter(Boolean) as string[],
    },
  ];

  const nothingRecorded = groups.every((group) => group.items.length === 0);

  return (
    <section
      id="credentials"
      className="scroll-mt-16 border-y border-gray-200/70 bg-background-light py-16 dark:border-gray-700/60 dark:bg-background-dark md:py-24"
    >
      <div className="container mx-auto max-w-6xl px-4">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <MainHeadline gradientStyle="partial" size="lg" className="mb-2">
            Admissions & Credentials
          </MainHeadline>
        </div>

        {nothingRecorded ? (
          // TODO(placeholder): no bar admissions, publications or community
          // entries in Sanity for this profile yet.
          <p className="text-center text-sm text-gray-500 dark:text-gray-400">
            Bar admissions, publications and community work are being added for
            this profile. Ask us directly if you need to confirm a credential
            before instructing.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {groups.map((group) => {
              const Icon = group.icon;
              return (
                <motion.div
                  key={group.title}
                  variants={fadeVariants}
                  initial="initial"
                  whileInView="animate"
                  viewport={{ once: true }}
                  className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800"
                >
                  <div className="flex items-center gap-3">
                    <Icon className="h-6 w-6 flex-shrink-0 text-brand-600 dark:text-brand-400" />
                    <h3 className="text-base font-bold text-gray-900 dark:text-white">
                      {group.title}
                    </h3>
                  </div>

                  {group.items.length > 0 ? (
                    <ul className="mt-4 space-y-2">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="text-sm leading-relaxed text-gray-600 dark:text-gray-400"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    // TODO(placeholder): nothing published for this group yet.
                    <p className="mt-4 text-sm text-gray-400 dark:text-gray-500">
                      Not yet listed
                    </p>
                  )}
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
