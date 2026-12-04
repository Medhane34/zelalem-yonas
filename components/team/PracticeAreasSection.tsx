// components/team/PracticeAreasSection.tsx
"use client"
import { motion } from 'framer-motion';
import { ScaleIcon, ShieldCheckIcon, DocumentTextIcon, BuildingOfficeIcon } from '@heroicons/react/24/outline';
import { fadeVariants } from '@/lib/motion';
import MainHeadline from '../atoms/MainHeadline';

interface PracticeArea {
  area?: string | null;
  result?: string | null;
}

interface PracticeAreasSectionProps {
  practiceAreas: PracticeArea[];
}

const iconMap = {
  'Family Law': ScaleIcon,
  'Estate Planning': DocumentTextIcon,
  'Corporate Law': BuildingOfficeIcon,
  'Litigation': ShieldCheckIcon,
  // Add more as needed
};

export const PracticeAreasSection = ({ practiceAreas }: PracticeAreasSectionProps) => {
  return (
    <section className="bg-white py-16 dark:bg-gray-900 md:py-24">
      <div className="mx-auto max-w-4xl px-4">
        
         <MainHeadline 
              
              gradientStyle="partial"
              size="lg"
              className="mb-2"
              align='center'
            >
              Practice Areas
            </MainHeadline>
        {practiceAreas.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {practiceAreas.map((area, index) => {
              const Icon = iconMap[area.area as keyof typeof iconMap] || ScaleIcon;
              return (
                <motion.div
                  key={index}
                  variants={fadeVariants}
                  initial="initial"
                  whileInView="animate"
                  viewport={{ once: true }}
                  className="flex items-start gap-4 rounded-2xl border border-gray-200 bg-gray-50 p-6 dark:border-gray-700 dark:bg-gray-800"
                >
                  <Icon className="w-8 h-8 text-brand-600 mt-1 flex-shrink-0" />
                  <div>
                    {area.area && (
                      <h3 className="mb-2 text-xl font-bold text-gray-900 dark:text-white">
                        {area.area}
                      </h3>
                    )}
                    {area.result && (
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {area.result}
                      </p>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="text-center">
            <p className="text-gray-500">Practice areas will be added soon.</p>
          </div>
        )}
      </div>
    </section>
  );
};