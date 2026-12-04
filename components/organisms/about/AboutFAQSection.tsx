// components/organisms/about/AboutFAQSection.tsx
"use client";

import { motion } from "framer-motion";
import { Accordion, AccordionItem } from "@heroui/react";
import AccentHeading from "@/components/atoms/AccentHeading";
import MainHeadline from "@/components/atoms/MainHeadline";
import { Paragraph } from "@/components/atoms/Paragraph";

// TODO(placeholder): these answers are deliberately generic. Confirm wording,
// fees and response times with the firm before publishing.
const aboutFaqs = [
  {
    question: "How do I book a consultation?",
    answer:
      "Use the contact form on this page or call our office. We will confirm a time and tell you what to bring to the first meeting.",
  },
  {
    question: "What should I bring to the first meeting?",
    answer:
      "Anything related to your matter — contracts, court documents, correspondence and any deadlines you have been given. If you are unsure, bring what you have and we will guide you.",
  },
  {
    question: "Do you take cases outside Addis Ababa?",
    answer:
      "Our office is in Addis Ababa and we work with clients across Ethiopia. Tell us where your matter is based and we will confirm how we can help.",
  },
  {
    question: "How are your fees structured?",
    answer:
      "Fees depend on the type and stage of the matter. We agree the scope and set out the costs in writing before work begins.",
  },
  {
    question: "How long will my case take?",
    answer:
      "Timelines depend on the court, the other parties and the complexity of the matter. After reviewing your case we give you a realistic estimate.",
  },
];

export const AboutFAQSection = () => {
  return (
    <section className="border-t border-gray-200/70 bg-background-light py-20 dark:border-gray-700/60 dark:bg-background-dark">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="grid gap-10 lg:grid-cols-3 lg:gap-8">
          {/* Heading column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-4 lg:col-span-1"
          >
            <AccentHeading size="sm" gradient="linear-gradient(90deg, #4361EE 0%, #3A0CA3 100%)">
              FAQ
            </AccentHeading>
            <MainHeadline gradientStyle="partial" size="lg" className="mb-2" align="left">
              Questions Before You Call
            </MainHeadline>
            <Paragraph className="text-text-light/70 dark:text-text-dark/70">
              Quick answers about consultations, documents, fees and timelines.
            </Paragraph>
          </motion.div>

          {/* Accordion column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="lg:col-span-2"
          >
            <Accordion variant="light" selectionMode="single" className="space-y-2">
              {aboutFaqs.map((faq) => (
                <AccordionItem key={faq.question} title={faq.question}>
                  <p className="mt-2 leading-relaxed text-text-light/80 dark:text-text-dark/80">
                    {faq.answer}
                  </p>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
