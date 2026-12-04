// components/team/PersonalStorySection.tsx
"use client"
import { motion } from 'framer-motion';
import { fadeVariants } from '@/lib/motion';

interface PersonalStoryProps {
  story: string;
  name: string;
}

export const PersonalStorySection = ({ story, name }: PersonalStoryProps) => {
  return (
    <section className="border-b border-gray-200/70 bg-background-light py-16 dark:border-gray-700/60 dark:bg-background-dark md:py-24">
      <div className="mx-auto max-w-4xl px-4 text-center">
        <motion.blockquote
          variants={fadeVariants}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="mb-6 font-serif text-2xl italic leading-relaxed text-gray-700 dark:text-gray-300 md:text-3xl"
        >
          "{story}"
        </motion.blockquote>

        <motion.p
          variants={fadeVariants}
          className="text-sm uppercase tracking-wide text-gray-500 dark:text-gray-400"
        >
          — {name}
        </motion.p>
      </div>
    </section>
  );
};