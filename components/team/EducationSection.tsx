"use client"
// components/team/EducationSection.tsx
import { motion } from 'framer-motion';
import { AcademicCapIcon, BookOpenIcon } from '@heroicons/react/24/outline';
import { fadeVariants } from '@/lib/motion';
import MainHeadline from '../atoms/MainHeadline';

interface EducationItem {
  degree: string;
  institution: string;
  year: string;
}

interface EducationSectionProps {
  education: EducationItem[];
}

const iconMap = {
  'JD': AcademicCapIcon,
  'LLM': AcademicCapIcon,
  'LLB': BookOpenIcon,
  'BA': AcademicCapIcon,
  default: AcademicCapIcon,
};

export const EducationSection = ({ education }: EducationSectionProps) => {
  return (
    <section className="py-16 md:py-24 bg-background-light dark:bg-background-dark">
      <div className="max-w-4xl mx-auto px-4">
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
              const Icon = AcademicCapIcon; // Default; customize based on degree if needed
              return (
                <motion.div
                  key={index}
                  variants={fadeVariants}
                  initial="initial"
                  whileInView="animate"
                  viewport={{ once: true }}
                  className="bg-white p-6 rounded-xl shadow-md border-l-4 border-brand-600"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <Icon className="w-8 h-8 text-brand-600 mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        {item.degree}
                      </h3>
                      <p className="text-gray-600">
                        {item.institution}
                      </p>
                      <p className="text-sm text-gray-500 mt-2">
                        {item.year}
                      </p>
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