// components/molecules/faq/FAQCategoryCard.tsx
"use client";

import { motion } from "framer-motion";
import { Icon } from "@/components/atoms/Icon";
import { SolidButton } from "@/components/atoms/Button";

interface FAQCategory {
  id: string;
  title: string;
  description: string;
  icon: string;
  questionCount: number;
  featuredQuestions: string[];
  color: "brand" | "accent";
}

interface FAQCategoryCardProps {
  category: FAQCategory;
  index: number;
  isActive: boolean;
  onExploreMore: (categoryId: string) => void;
}

export const FAQCategoryCard = ({ 
  category, 
  index, 
  isActive, 
  onExploreMore 
}: FAQCategoryCardProps) => {
  
  const handleClick = () => {
    onExploreMore(category.id);
    
    // Optional: Analytics tracking
    console.log(`FAQ category clicked: ${category.title}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ 
        y: -4,
        transition: { type: "spring", stiffness: 400, damping: 25 }
      }}
      className="group relative cursor-pointer"
      onClick={handleClick}
    >
      {/* Card Container with Active State */}
      <div className={`
        relative rounded-2xl p-8 shadow-card border transition-all duration-300 h-full flex flex-col
        ${isActive 
          ? category.color === 'brand'
            ? 'bg-brand-50 dark:bg-brand-900/20 border-brand-200 dark:border-brand-700 shadow-lg' 
            : 'bg-accent-50 dark:bg-accent-900/20 border-accent-200 dark:border-accent-700 shadow-lg'
          : 'bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 hover:shadow-card-hover'
        }
      `}>
        
        {/* Active State Indicator Badge */}
        {isActive && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="absolute -top-2 -right-2"
          >
            <div className={`
              px-3 py-1 rounded-full text-xs font-semibold shadow-lg
              ${category.color === 'brand'
                ? 'bg-brand-500 text-white'
                : 'bg-accent-500 text-white'
              }
            `}>
              Viewing
            </div>
          </motion.div>
        )}

        {/* Icon Header with Pulse Animation when Active */}
        <div className="mb-6 relative">
          <motion.div
            animate={isActive ? { 
              scale: [1, 1.05, 1],
              transition: { duration: 2, repeat: Infinity }
            } : {}}
            className={`
              w-16 h-16 rounded-2xl flex items-center justify-center mb-4 relative
              ${category.color === 'brand' 
                ? 'bg-brand-100 dark:bg-brand-900/30' 
                : 'bg-accent-100 dark:bg-accent-900/30'
              }
            `}
          >
            <Icon 
              name={category.icon as any}
              size="xl"
              className={
                category.color === 'brand'
                  ? 'text-brand-600 dark:text-brand-400'
                  : 'text-accent-600 dark:text-accent-400'
              }
            />
            
            {/* Active State Pulse Ring */}
            {isActive && (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1.2, opacity: 0 }}
                transition={{ duration: 2, repeat: Infinity }}
                className={`
                  absolute inset-0 rounded-2xl border-2
                  ${category.color === 'brand'
                    ? 'border-brand-400'
                    : 'border-accent-400'
                  }
                `}
              />
            )}
          </motion.div>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col">
          {/* Title & Description */}
          <motion.h3 
            className={`
              text-xl font-bold mb-3
              ${isActive
                ? category.color === 'brand'
                  ? 'text-brand-700 dark:text-brand-300'
                  : 'text-accent-700 dark:text-accent-300'
                : 'text-gray-900 dark:text-white'
              }
            `}
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            {category.title}
          </motion.h3>
          
          <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
            {category.description}
          </p>

          {/* Featured Questions with Enhanced Interaction */}
          <div className="space-y-3 mb-6 flex-1">
            {category.featuredQuestions.map((question, qIndex) => (
              <motion.div 
                key={qIndex} 
                className="flex items-start gap-3 group/item"
                whileHover={{ x: 4 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <motion.div
                  whileHover={{ scale: 1.2 }}
                  className={`
                    w-2 h-2 rounded-full mt-2 flex-shrink-0
                    ${category.color === 'brand'
                      ? 'bg-brand-500 group-hover/item:bg-brand-600'
                      : 'bg-accent-500 group-hover/item:bg-accent-600'
                    }
                  `}
                />
                <p className="text-sm text-gray-700 dark:text-gray-300 group-hover/item:text-gray-900 dark:group-hover/item:text-white transition-colors">
                  {question}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Footer with Enhanced CTA */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
            <span className={`
              text-sm transition-colors
              ${isActive
                ? category.color === 'brand'
                  ? 'text-brand-600 dark:text-brand-400'
                  : 'text-accent-600 dark:text-accent-400'
                : 'text-gray-500 dark:text-gray-400'
              }
            `}>
              {category.questionCount} questions
            </span>
            
            <SolidButton
              color={category.color}
              size="sm"
              onClick={() => {
                handleClick();
              }}
              className={`
                font-semibold relative overflow-hidden
                ${isActive ? 'ring-2 ring-offset-2' : ''}
                ${category.color === 'brand' 
                  ? 'ring-brand-500' 
                  : 'ring-accent-500'
                }
              `}
            >
              <motion.span
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {isActive ? 'Viewing Questions →' : 'Explore More →'}
              </motion.span>
              
              {/* Button Shine Effect */}
              <motion.div
                className="absolute inset-0 bg-white/20 -skew-x-12"
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.5 }}
              />
            </SolidButton>
          </div>
        </div>

        {/* Enhanced Hover Effect Border */}
        <div className={`
          absolute inset-0 rounded-2xl border-2 border-transparent transition-all duration-300
          ${isActive
            ? category.color === 'brand'
              ? 'border-brand-300 dark:border-brand-600'
              : 'border-accent-300 dark:border-accent-600'
            : `group-hover:border-opacity-50 ${
                category.color === 'brand'
                  ? 'group-hover:border-brand-300'
                  : 'group-hover:border-accent-300'
              }`
          }
        `} />
      </div>

      {/* Enhanced Background Glow Effect */}
      <div className={`
        absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 blur-xl -z-10
        ${isActive ? 'opacity-100' : 'group-hover:opacity-50'}
        ${category.color === 'brand'
          ? 'bg-brand-200 dark:bg-brand-800'
          : 'bg-accent-200 dark:bg-accent-800'
        }
      `} />
      
      {/* Click Ripple Effect */}
      <motion.div
        className="absolute inset-0 rounded-2xl bg-current opacity-0 -z-10"
        whileTap={{ 
          opacity: 0.1,
          scale: 0.98 
        }}
        transition={{ duration: 0.2 }}
      />
    </motion.div>
  );
};