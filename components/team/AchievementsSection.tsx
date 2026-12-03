// components/team/AchievementsSection.tsx
"use client"
import { motion } from 'framer-motion';
import { TrophyIcon, BookOpenIcon, MicrophoneIcon } from '@heroicons/react/24/outline';
import { fadeVariants } from '@/lib/motion';
import MainHeadline from '../atoms/MainHeadline';

interface Achievement {
  text: string;
}

interface AchievementsSectionProps {
  achievements: Achievement[];
}

const iconMap = {
  'Super Lawyers': TrophyIcon,
  'Best Lawyers': TrophyIcon,
  'Published': BookOpenIcon,
  'Speaker': MicrophoneIcon,
  default: TrophyIcon,
};

export const AchievementsSection = ({ achievements }: AchievementsSectionProps) => {
  return (
    <section className="py-16 md:py-24 bg-background-light dark:bg-background-dark">
      <div className="max-w-4xl mx-auto px-4">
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
              const Icon = TrophyIcon; // Default; customize based on text if needed
              return (
                <motion.li
                  key={index}
                  variants={fadeVariants}
                  initial="initial"
                  whileInView="animate"
                  viewport={{ once: true }}
                  className="flex items-start gap-4"
                >
                  <Icon className="w-6 h-6 text-brand-600 mt-1 flex-shrink-0" />
                  <span className="text-gray-600 text-lg">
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