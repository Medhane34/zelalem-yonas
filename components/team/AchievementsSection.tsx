// components/team/AchievementsSection.tsx
"use client"
import { motion } from 'framer-motion';
import { TrophyIcon } from '@heroicons/react/24/outline';
import { fadeVariants } from '@/lib/motion';
import MainHeadline from '../atoms/MainHeadline';

interface Achievement {
  text: string;
}

interface AchievementsSectionProps {
  achievements: Achievement[];
}

export const AchievementsSection = ({ achievements }: AchievementsSectionProps) => {
  return (
    <section className="bg-white py-16 dark:bg-gray-900 md:py-24">
      <div className="mx-auto max-w-4xl px-4">
        {/* <motion.h2
          variants={fadeVariants}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12"
        >
          
        </motion.h1> */}
 <MainHeadline 
              
              gradientStyle="partial"
              size="lg"
              className="mb-2"
            >
              Achievements
            </MainHeadline>
        {achievements.length > 0 ? (
          <ul className="space-y-4">
            {achievements.map((achievement, index) => {
              const Icon = TrophyIcon;
              return (
                <motion.li
                  key={index}
                  variants={fadeVariants}
                  initial="initial"
                  whileInView="animate"
                  viewport={{ once: true }}
                  className="flex items-start gap-4 rounded-2xl border border-gray-200 p-5 dark:border-gray-700"
                >
                  <Icon className="w-6 h-6 text-brand-600 mt-1 flex-shrink-0" />
                  <span className="text-lg text-gray-600 dark:text-gray-400">
                    {achievement.text}
                  </span>
                </motion.li>
              );
            })}
          </ul>
        ) : (
          <div className="text-center">
            <p className="text-gray-500">Achievements will be added soon.</p>
          </div>
        )}
      </div>
    </section>
  );
};