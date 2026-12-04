// components/team/TestimonialsSection.tsx
"use client";

import { motion } from "framer-motion";
import { CheckCircleIcon } from "@heroicons/react/24/outline";
import { fadeVariants } from "@/lib/motion";
import MainHeadline from "@/components/atoms/MainHeadline";

interface Testimonial {
  quote?: string | null;
  author?: string | null;
  role?: string | null;
}

interface ClientResult {
  title?: string | null;
  outcome?: string | null;
}

interface TestimonialsSectionProps {
  testimonials?: Testimonial[] | null;
  clientResults?: ClientResult[] | null;
}

export const TestimonialsSection = ({
  testimonials,
  clientResults,
}: TestimonialsSectionProps) => {
  const quotes = (testimonials ?? []).filter((entry) => entry?.quote);
  const results = (clientResults ?? []).filter(
    (entry) => entry?.title || entry?.outcome,
  );

  // Nothing published for this profile: render no section at all rather than an
  // empty shell.
  if (quotes.length === 0 && results.length === 0) return null;

  return (
    <section className="bg-white py-16 dark:bg-gray-900 md:py-24">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <MainHeadline gradientStyle="partial" size="lg" className="mb-2">
            What Clients Say
          </MainHeadline>
        </div>

        {quotes.length > 0 && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {quotes.map((testimonial, index) => (
              <motion.blockquote
                key={`${testimonial.author ?? "client"}-${index}`}
                variants={fadeVariants}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                className="rounded-2xl border border-gray-200 bg-gray-50 p-8 dark:border-gray-700 dark:bg-gray-800"
              >
                <p className="text-lg leading-relaxed text-gray-700 dark:text-gray-300">
                  “{testimonial.quote}”
                </p>
                <footer className="mt-4 text-sm font-semibold text-gray-900 dark:text-white">
                  {testimonial.author ?? "—"}
                  {testimonial.role && (
                    <span className="ml-2 font-normal text-gray-500 dark:text-gray-400">
                      {testimonial.role}
                    </span>
                  )}
                </footer>
              </motion.blockquote>
            ))}
          </div>
        )}

        {results.length > 0 && (
          <motion.ul
            variants={fadeVariants}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2"
          >
            {results.map((result, index) => (
              <li
                key={`${result.title ?? "result"}-${index}`}
                className="flex items-start gap-3 rounded-xl border border-gray-200 p-5 dark:border-gray-700"
              >
                <CheckCircleIcon className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand-600 dark:text-brand-400" />
                <div>
                  {result.title && (
                    <p className="text-sm font-bold text-gray-900 dark:text-white">
                      {result.title}
                    </p>
                  )}
                  {result.outcome && (
                    <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                      {result.outcome}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </motion.ul>
        )}
      </div>
    </section>
  );
};
