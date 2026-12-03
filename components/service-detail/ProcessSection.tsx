// components/service-detail/ProcessSection.tsx
"use client";

import { motion } from "framer-motion";
import { fadeVariants, staggerContainer, staggerChild } from "@/lib/motion";
import {
  MagnifyingGlassIcon,
  CheckBadgeIcon,
  DocumentTextIcon,
  ScaleIcon,
  DocumentIcon,
  BuildingLibraryIcon,
  DocumentCheckIcon,
  GlobeAltIcon,
  HomeIcon,
  BanknotesIcon,
  ShieldCheckIcon,
  ChartBarIcon,
} from "@heroicons/react/24/outline";
import type { Service } from "@/types/services";

interface ProcessSectionProps {
  service: Pick<Service, "process" | "iconName">;
}

// Map iconName → Icon
const iconMap: Record<string, React.ComponentType<any>> = {
  scale: ScaleIcon,
  document: DocumentIcon,
  building: BuildingLibraryIcon,
  "document-check": DocumentCheckIcon,
  globe: GlobeAltIcon,
  home: HomeIcon,
  banknotes: BanknotesIcon,
  shield: ShieldCheckIcon,
  chart: ChartBarIcon,
  search: MagnifyingGlassIcon,
  check: CheckBadgeIcon,
  file: DocumentTextIcon,
};

const defaultSteps: { step: string; description: string; iconName?: string }[] = [
  { step: "Research Suburbs", description: "..." },
  { step: "Instant Valuation", description: "..." },
  { step: "Track Property", description: "..." },
];

export const ProcessSection = ({ service }: ProcessSectionProps) => {
  const steps = service.process.length > 0 ? service.process : defaultSteps;
  const serviceIcon = iconMap[service.iconName] || ScaleIcon;

  // Step 1 inherits the practice-area icon, later steps walk the engagement
  // from paperwork to outcome.
  const fallbackIcons = [serviceIcon, DocumentTextIcon, CheckBadgeIcon];

  return (
    <section className="bg-background-light dark:bg-background-dark py-16 lg:py-24">
      <div className="container mx-auto px-4">
        <motion.h2
          variants={fadeVariants}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="text-center text-3xl sm:text-4xl lg:text-5xl font-bold text-text-light dark:text-text-dark mb-12"
        >
          How it works
        </motion.h2>

        <div className="relative">
          {/* Connector: a dashed rule that runs behind the step cards */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-12 z-0 hidden border-t-2 border-dashed border-brand-200 dark:border-brand-800 md:block"
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12"
          >
            {steps.map((step, index) => {
              const StepIcon =
                (step.iconName && iconMap[step.iconName]) ||
                fallbackIcons[index] ||
                CheckBadgeIcon;

              return (
                <motion.div
                  key={index}
                  variants={staggerChild}
                  whileHover={{ y: -8 }}
                  className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg text-center group z-10"
                >
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-brand-100 dark:bg-brand-900/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <StepIcon className="w-8 h-8 text-brand-600 dark:text-brand-400" />
                  </div>

                  <span className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-accent-500 text-white text-sm font-bold flex items-center justify-center">
                    {index + 1}
                  </span>

                  <h3 className="font-bold text-lg mb-2 text-text-light dark:text-text-dark">
                    {step.step}
                  </h3>
                  <p className="text-sm text-text-light/70 dark:text-text-dark/70">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
