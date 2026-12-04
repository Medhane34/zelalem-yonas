"use client"
// components/team/EducationSection.tsx
import { motion } from 'framer-motion';
import { AcademicCapIcon } from '@heroicons/react/24/outline';
import { fadeVariants } from '@/lib/motion';
import MainHeadline from '../atoms/MainHeadline';

interface EducationItem {
  degree?: string | null;
  institution?: string | null;
  year?: string | null;
}

interface EducationSectionProps {
  education: EducationItem[];
}

export const EducationSection = ({ education }: EducationSectionProps) => {
  return (
    <section className="border-y border-gray-200/70 bg-background-light py-16 dark:border-gray-700/60 dark:bg-background-dark md:py-24">
      <div className="mx-auto max-w-4xl px-4">
       {/*  <motion.h2
          variants={fadeVariants}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12"
        >
          
        </motion.h2> */}
 <MainHeadline 
              
              gradientStyle="partial"
              size="lg"
              className="mb-2"
            >
              Education & Credentials
            </MainHeadline>
        {education.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {education.map((item, index) => {
              const Icon = AcademicCapIcon;
              return (
                <motion.div
                  key={index}
                  variants={fadeVariants}
                  initial="initial"
                  whileInView="animate"
                  viewport={{ once: true }}
                  className="rounded-2xl border border-gray-200 border-l-4 border-l-brand-600 bg-white p-6 shadow-sm dark:border-gray-700 dark:border-l-brand-500 dark:bg-gray-800"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <Icon className="w-8 h-8 text-brand-600 mt-1 flex-shrink-0" />
                    <div>
                      {item.degree && (
                        <h3 className="mb-2 text-xl font-bold text-gray-900 dark:text-white">
                          {item.degree}
                        </h3>
                      )}
                      {item.institution && (
                        <p className="text-gray-600 dark:text-gray-400">
                          {item.institution}
                        </p>
                      )}
                      {item.year && (
                        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                          {item.year}
                        </p>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="text-center">
            <p className="text-gray-500">Educational background will be added soon.</p>
          </div>
        )}
      </div>
    </section>
  );
};