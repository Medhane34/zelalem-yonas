// components/molecules/contact/ContactCard.tsx
"use client";

import { motion } from "framer-motion";
import { fadeVariants, cardVariants } from "@/lib/motion";
import { Icon } from "@/components/atoms/Icon";
import { SolidButton } from "@/components/atoms/Button";

interface ContactMethod {
  id: number;
  icon: string;
  title: string;
  description: string;
  details: string;
  availability: string;
  cta: {
    text: string;
    action: string;
  };
  accentColor: "brand" | "accent";
}

interface ContactCardProps {
  method: ContactMethod;
  index: number;
}

export const ContactCard = ({ method, index }: ContactCardProps) => {
  const handleAction = () => {
    if (method.cta.action.startsWith('http')) {
      window.open(method.cta.action, '_blank', 'noopener,noreferrer');
    } else {
      window.location.href = method.cta.action;
    }
  };

  return (
    <motion.div
      variants={cardVariants}
      custom={index}
      className="group relative"
    >
      {/* Card Container */}
      <div className="relative bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-card hover:shadow-card-hover border border-gray-100 dark:border-gray-700 transition-all duration-300 h-full flex flex-col">
        
        {/* Icon with Accent Background */}
        <div className="mb-6">
          <div className={`
            w-16 h-16 rounded-2xl flex items-center justify-center mb-4
            ${method.accentColor === 'brand' 
              ? 'bg-brand-100 dark:bg-brand-900/30' 
              : 'bg-accent-100 dark:bg-accent-900/30'
            }
          `}>
            <Icon 
              name={method.icon as any}
              size="xl"
              className={
                method.accentColor === 'brand'
                  ? 'text-brand-600 dark:text-brand-400'
                  : 'text-accent-600 dark:text-accent-400'
              }
            />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col">
          {/* Title */}
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
            {method.title}
          </h3>

          {/* Description */}
          <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed flex-1">
            {method.description}
          </p>

          {/* Details */}
          <div className="space-y-3 mb-6">
            <div className="flex items-start gap-3">
              <div className={`
                w-2 h-2 rounded-full mt-2 flex-shrink-0
                ${method.accentColor === 'brand'
                  ? 'bg-brand-500'
                  : 'bg-accent-500'
                }
              `} />
              <p className="text-lg font-semibold text-gray-900 dark:text-white">
                {method.details}
              </p>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full mt-2 flex-shrink-0 bg-gray-400" />
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {method.availability}
              </p>
            </div>
          </div>

          {/* CTA Button */}
          <div className="mt-auto">
            <SolidButton
              color={method.accentColor}
              size="lg"
              onClick={handleAction}
              className="w-full justify-center"
            >
              {method.cta.text}
            </SolidButton>
          </div>
        </div>

        {/* Hover Effect Border */}
        <div className={`
          absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-opacity-20 transition-all duration-300
          ${method.accentColor === 'brand'
            ? 'group-hover:border-brand-500'
            : 'group-hover:border-accent-500'
          }
        `} />
      </div>

      {/* Background Glow Effect */}
      <div className={`
        absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl -z-10
        ${method.accentColor === 'brand'
          ? 'bg-brand-200 dark:bg-brand-800'
          : 'bg-accent-200 dark:bg-accent-800'
        }
      `} />
    </motion.div>
  );
};