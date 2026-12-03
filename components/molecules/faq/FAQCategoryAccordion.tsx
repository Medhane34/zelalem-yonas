// components/molecules/faq/FAQCategoryAccordion.tsx
"use client";

import { motion, AnimatePresence } from "framer-motion";
import { FAQItem } from "./FAQItem";


interface FAQQuestion {
  id: number;
  question: string;
  answer: string;
  tags: string[];
}

interface FAQCategory {
  id: string;
  title: string;
  description: string;
  questions: FAQQuestion[];
}

interface FAQCategoryAccordionProps {
  category: FAQCategory;
  isActive: boolean;
  openItems: Set<number>;
  onToggleItem: (itemId: number) => void;
}

export const FAQCategoryAccordion = ({
  category,
  isActive,
  openItems,
  onToggleItem
}: FAQCategoryAccordionProps) => {
  return (
    <motion.div
      id={category.id}
      initial={false}
      animate={{ 
        opacity: isActive ? 1 : 0.7,
        y: isActive ? 0 : 10
      }}
      transition={{ duration: 0.3 }}
      className={`relative ${
        isActive 
          ? 'scale-100' 
          : 'scale-98 opacity-70'
      } transition-all duration-300`}
    >
      {/* Category Header */}
      <motion.div
        initial={false}
        animate={{
          backgroundColor: isActive 
            ? 'rgba(0, 91, 219, 0.05)' 
            : 'rgba(0, 0, 0, 0)'
        }}
        className="rounded-2xl p-8 mb-6 border border-gray-200 dark:border-gray-700"
      >
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              {category.title}
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              {category.description}
            </p>
          </div>
          
          {/* Active Category Indicator */}
          {isActive && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="flex items-center gap-2 px-3 py-1 bg-brand-100 dark:bg-brand-900/30 rounded-full"
            >
              <div className="w-2 h-2 bg-brand-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-brand-700 dark:text-brand-300 font-medium">
                Active
              </span>
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Questions Accordion */}
      <div className="space-y-4">
        <AnimatePresence>
          {category.questions.map((question, index) => (
            <FAQItem
              key={question.id}
              question={question}
              index={index}
              isOpen={openItems.has(question.id)}
              onToggle={() => onToggleItem(question.id)}
              isCategoryActive={isActive}
            />
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};