// components/organisms/about/ApproachSection.tsx
"use client";

import { motion } from "framer-motion";
import {
  ChatBubbleLeftRightIcon,
  ClipboardDocumentListIcon,
  ScaleIcon,
  CheckBadgeIcon,
} from "@heroicons/react/24/outline";
import AccentHeading from "@/components/atoms/AccentHeading";
import MainHeadline from "@/components/atoms/MainHeadline";

const steps = [
  {
    title: "Consultation",
    description:
      "We listen first — your situation, your priorities and the outcome you need.",
    icon: ChatBubbleLeftRightIcon,
  },
  {
    title: "Strategy",
    description:
      "You receive a clear plan: the legal options, the likely path and the next steps.",
    icon: ClipboardDocumentListIcon,
  },
  {
    title: "Representation",
    description:
      "We handle filings, negotiations and court appearances on your behalf.",
    icon: ScaleIcon,
  },
  {
    title: "Resolution",
    description:
      "We pursue settlement or judgment, and remain available after your matter closes.",
    icon: CheckBadgeIcon,
  },
];

export const ApproachSection = () => {
  return (
    <section className="bg-background-light py-20 dark:bg-background-dark">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <AccentHeading size="sm" gradient="linear-gradient(90deg, #4361EE 0%, #3A0CA3 100%)">
            Our Approach
          </AccentHeading>
          <MainHeadline gradientStyle="partial" size="lg" className="mb-2">
            From Your First Call to a Final Resolution
          </MainHeadline>
        </div>

        <div className="relative">
          {/* Connector rule behind the cards on wide screens */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-12 z-0 hidden border-t-2 border-dashed border-brand-200 dark:border-brand-800 md:block"
          />

          <div className="relative z-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {steps.map((step, index) => {
              const StepIcon = step.icon;

              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                  className="group relative rounded-2xl bg-white p-6 text-center shadow-lg dark:bg-gray-800"
                >
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-brand-100 transition-transform group-hover:scale-110 dark:bg-brand-900/30">
                    <StepIcon className="h-8 w-8 text-brand-600 dark:text-brand-400" />
                  </div>

                  <span className="absolute -right-3 -top-3 flex h-8 w-8 items-center justify-center rounded-full bg-accent-500 text-sm font-bold text-white">
                    {index + 1}
                  </span>

                  <h3 className="mb-2 text-lg font-bold text-text-light dark:text-text-dark">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-text-light/70 dark:text-text-dark/70">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
