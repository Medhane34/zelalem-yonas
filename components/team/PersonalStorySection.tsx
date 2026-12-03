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
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <motion.blockquote
          variants={fadeVariants}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="text-2xl md:text-3xl font-serif italic text-gray-700 leading-relaxed mb-6"
        >
          "{story}"
        </motion.blockquote>

        <motion.p
          variants={fadeVariants}
          className="text-sm text-gray-500 uppercase tracking-wide"
        >
          — {name}
        </motion.p>
      </div>
    </section>
  );
};