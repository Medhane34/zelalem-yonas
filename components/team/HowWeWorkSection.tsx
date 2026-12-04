// components/team/HowWeWorkSection.tsx
"use client";

import { motion } from "framer-motion";
import {
  ChatBubbleLeftRightIcon,
  MapIcon,
  ScaleIcon,
} from "@heroicons/react/24/outline";
import { fadeVariants } from "@/lib/motion";
import AccentHeading from "@/components/atoms/AccentHeading";
import MainHeadline from "@/components/atoms/MainHeadline";

// Process copy only - no statistics, awards or dates are claimed here.
const steps = [
  {
    title: "Tell us what happened",
    description:
      "A short call or message is enough to start. You explain the situation in your own words and we tell you what we need to look at.",
    icon: ChatBubbleLeftRightIcon,
  },
  {
    title: "We map your options",
    description:
      "We review the documents and the timeline, then set out the realistic paths forward, the likely costs and the trade-offs of each.",
    icon: MapIcon,
  },
  {
    title: "We handle the process",
    description:
      "Your attorney runs the filing, negotiation or hearing and keeps you updated at each step, in the language you prefer.",
    icon: ScaleIcon,
  },
];

export const HowWeWorkSection = () => {
  return (
    <section className="border-y border-gray-200/70 bg-white py-16 dark:border-gray-700/60 dark:bg-gray-900 md:py-24">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <AccentHeading
            size="sm"
            align="center"
            gradient="linear-gradient(90deg, #4361EE 0%, #3A0CA3 100%)"
          >
            Working Together
          </AccentHeading>
          <MainHeadline gradientStyle="partial" size="lg" className="mb-2">
            How a Case Starts With Us
          </MainHeadline>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.title}
                variants={fadeVariants}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                className="relative rounded-2xl border border-gray-200 bg-gray-50 p-8 dark:border-gray-700 dark:bg-gray-800"
              >
                <span className="absolute right-6 top-5 text-4xl font-bold text-gray-200 dark:text-gray-700">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <Icon className="h-9 w-9 text-brand-600 dark:text-brand-400" />
                <h3 className="mt-5 text-lg font-bold text-gray-900 dark:text-white">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
