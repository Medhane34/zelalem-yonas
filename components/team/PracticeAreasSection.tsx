// components/team/PracticeAreasSection.tsx
"use client"
import { motion } from 'framer-motion';
import { ScaleIcon, ShieldCheckIcon, DocumentTextIcon, BuildingOfficeIcon } from '@heroicons/react/24/outline';
import { fadeVariants } from '@/lib/motion';
import AccentHeading from '../atoms/AccentHeading';
import MainHeadline from '../atoms/MainHeadline';

interface PracticeArea {
  area: string;
  result: string;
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
    <section className="py-16 md:py-24 bg-background-light dark:bg-background-dark">
      <div className="max-w-4xl mx-auto px-4">
        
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
                  className="flex items-start gap-4"
                >
                  <Icon className="w-8 h-8 text-brand-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-xl font-bold text-text-light dark:text-text-dark mb-2">
                      {area.area}
                    </h3>
                    <p className="text-text-light dark:text-text-yellow-500 text-sm">
                      {area.result}
                    </p>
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