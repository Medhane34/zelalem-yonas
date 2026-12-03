// components/service-detail/OverviewSection.tsx
"use client";

import { motion } from "framer-motion";
import { fadeVariants } from "@/lib/motion";
import MainHeadline from "../atoms/MainHeadline";
import { Paragraph } from "../atoms";
import { SolidButton } from "../atoms/Button";
import type { Service } from "@/types/services";

interface OverviewSectionProps {
  service: Pick<Service, "title" | "longDescription" | "hero" | "slug">;
}

export const OverviewSection = ({ service }: OverviewSectionProps) => {
  // Nothing to say when the CMS overview has not been written yet.
  if (!service.longDescription?.trim()) return null;

  return (
    <section className="bg-background-light dark:bg-background-dark py-16 lg:py-24">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="grid gap-10 lg:grid-cols-3 lg:gap-16">
          {/* Narrative */}
          <motion.div
            variants={fadeVariants}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-600 dark:text-brand-400">
              Overview
            </p>
            <MainHeadline
              gradientStyle="partial"
              size="lg"
              align="left"
              className="mt-2 mb-6"
            >
              Our {service.title} practice
            </MainHeadline>
            <Paragraph className="max-w-2xl text-text-light/80 dark:text-text-dark/80">
              {service.longDescription}
            </Paragraph>
          </motion.div>

          {/* At a glance — facts come from existing service data only */}
          <motion.aside
            variants={fadeVariants}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="h-fit rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-slate-800/50"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-text-light/50 dark:text-text-dark/50">
              At a glance
            </p>

            <dl className="mt-5 space-y-5">
              <div>
                <dt className="text-xs uppercase tracking-wide text-text-light/50 dark:text-text-dark/50">
                  Practice area
                </dt>
                <dd className="mt-1 text-base font-semibold text-text-light dark:text-text-dark">
                  {service.title}
                </dd>
              </div>

              {service.hero.badges.length > 0 && (
                <div>
                  <dt className="text-xs uppercase tracking-wide text-text-light/50 dark:text-text-dark/50">
                    What we handle
                  </dt>
                  <dd className="mt-2 flex flex-wrap gap-2">
                    {service.hero.badges.map((badge) => (
                      <span
                        key={badge}
                        className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700 dark:bg-brand-900/30 dark:text-brand-300"
                      >
                        {badge}
                      </span>
                    ))}
                  </dd>
                </div>
              )}
            </dl>

            <SolidButton
              href={`/contact?service=${service.slug}`}
              color="brand"
              className="mt-6 w-full"
            >
              Book a consultation
            </SolidButton>
          </motion.aside>
        </div>
      </div>
    </section>
  );
};
