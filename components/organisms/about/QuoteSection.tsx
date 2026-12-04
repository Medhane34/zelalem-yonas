// components/organisms/about/QuoteSection.tsx
"use client";

import { motion } from "framer-motion";
import { fadeVariants } from "@/lib/motion";
import { QuoteDisplay } from "@/components/molecules/QuoteDisplay";

export const QuoteSection = () => {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      {/* Background Image with Gradient Overlay (gavel photograph, in /public) */}
      <div className="absolute inset-0">
        <div
          className="h-full w-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url("/Law%20Firm%20Picture%20(4).jpg")',
          }}
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-brand-900/85 via-brand-800/75 to-accent-900/70" />

        {/* Subtle Pattern Overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-brand-900/20 to-transparent" />
      </div>

      {/* Content */}
      <motion.div
        variants={fadeVariants}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        className="relative container mx-auto max-w-4xl px-4 text-center"
      >
        <QuoteDisplay />
      </motion.div>
    </section>
  );
};
