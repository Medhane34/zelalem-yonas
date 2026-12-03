// components/molecules/faq/FAQItem.tsx
"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "@/components/atoms/Icon";

interface FAQQuestion {
  id: number;
  question: string;
  answer: string;
  tags: string[];
}

interface FAQItemProps {
  question: FAQQuestion;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
  isCategoryActive: boolean;
}

export const FAQItem = ({
  question,
  index,
  isOpen,
  onToggle,
  isCategoryActive
}: FAQItemProps) => {
  return (
    <motion.div
      initial={false}
      animate={{ 
        scale: isCategoryActive ? 1 : 0.98,
        opacity: isCategoryActive ? 1 : 0.8
      }}
      className={`
        bg-white dark:bg-gray-800 rounded-2xl border transition-all duration-200
        ${isOpen 
          ? 'border-brand-200 dark:border-brand-700 shadow-lg' 
          : 'border-gray-200 dark:border-gray-700 shadow-card hover:shadow-card-hover'
        }
        ${isCategoryActive ? 'cursor-pointer' : 'cursor-default'}
      `}
      whileHover={isCategoryActive ? { y: -2 } : {}}
      onClick={isCategoryActive ? onToggle : undefined}
    >
      {/* Question Header */}
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-sm font-medium text-brand-600 dark:text-brand-400">
                Q{index + 1}
              </span>
              {question.tags.map(tag => (
                <span 
                  key={tag}
                  className="px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
            <h4 className={`
              text-lg font-semibold pr-8
              ${isOpen 
                ? 'text-brand-700 dark:text-brand-300' 
                : 'text-gray-900 dark:text-white'
              }
            `}>
              {question.question}
            </h4>
          </div>
          
          {/* Expand/Collapse Icon */}
          {isCategoryActive && (
            <motion.div
              animate={{ rotate: isOpen ? 180 : 0 }}
              transition={{ duration: 0.3 }}
              className="flex-shrink-0 w-8 h-8 bg-brand-100 dark:bg-brand-900/30 rounded-full flex items-center justify-center"
            >
              <Icon 
                name="ChevronDownIcon"
                size="sm"
                className="text-brand-600 dark:text-brand-400"
              />
            </motion.div>
          )}
        </div>
      </div>

      {/* Answer Content */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ 
              height: "auto", 
              opacity: 1,
              transition: {
                height: { duration: 0.3 },
                opacity: { duration: 0.2, delay: 0.1 }
              }
            }}
            exit={{ 
              height: 0, 
              opacity: 0,
              transition: {
                height: { duration: 0.3 },
                opacity: { duration: 0.2 }
              }
            }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 border-t border-gray-100 dark:border-gray-700 pt-4">
              <div className="prose prose-gray dark:prose-invert max-w-none">
                {question.answer.split('\n').map((paragraph, pIndex) => (
                  <p key={pIndex} className="mb-4 text-gray-600 dark:text-gray-300 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
              
              {/* Follow-up Action */}
              <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-700">
                <button className="text-sm text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300 font-medium flex items-center gap-2">
                  <span>Still have questions about this?</span>
                  <Icon name="ArrowRightIcon" size="sm" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};