// components/team/TeamDirectoryHero.tsx
"use client";

import { motion } from "framer-motion";
import AccentHeading from "@/components/atoms/AccentHeading";
import MainHeadline from "@/components/atoms/MainHeadline";
import { OutlineButton, SolidButton } from "@/components/atoms/Button";

interface TeamDirectoryHeroProps {
  /** Number of profiles that will actually render as links. */
  memberCount: number;
}

export const TeamDirectoryHero = ({ memberCount }: TeamDirectoryHeroProps) => {
  return (
    <section className="relative overflow-hidden border-b border-gray-200/70 bg-gradient-to-b from-brand-50 via-white to-white dark:border-gray-700/60 dark:from-gray-900 dark:via-gray-900 dark:to-gray-900">
      {/* Decorative only: keeps the text hero from looking like a blank page. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-brand-200/40 blur-3xl dark:bg-brand-900/20"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-accent-200/40 blur-3xl dark:bg-accent-900/20"
      />

      <div className="container relative mx-auto max-w-4xl px-4 py-16 text-center md:py-24">
        <AccentHeading
          size="sm"
          align="center"
          gradient="linear-gradient(90deg, #4361EE 0%, #3A0CA3 100%)"
        >
          Our Team
        </AccentHeading>

        <MainHeadline
          as="h1"
          gradientStyle="partial"
          size="lg"
          className="mb-4"
        >
          Meet the Attorneys Behind Your Case
        </MainHeadline>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mx-auto max-w-2xl text-lg leading-relaxed text-gray-600 dark:text-gray-400"
        >
          Every matter at Zelalem &amp; Yonas is handled by an attorney you can
          speak to directly. Read a profile to see how each of us works, what we
          focus on, and how to book a consultation.
        </motion.p>

        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <SolidButton
            href="/contact"
            color="brand"
            className="px-8 py-3 text-base font-semibold"
          >
            Book a consultation
          </SolidButton>
          <OutlineButton
            href="/about#values"
            className="px-8 py-3 text-base font-semibold"
          >
            How we work
          </OutlineButton>
        </div>

        <p className="mt-8 text-sm text-gray-500 dark:text-gray-400">
          {memberCount > 0
            ? `${memberCount} attorney profile${memberCount === 1 ? "" : "s"} available`
            : "Attorney profiles are being added"}
          {" · "}Addis Ababa, Ethiopia
        </p>
      </div>
    </section>
  );
};
