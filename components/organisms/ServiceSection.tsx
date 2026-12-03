// components/organisms/ServiceSection.tsx
"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ServiceCard } from "@/components/molecules/ServiceCard";
import { SolidButton } from "@/components/atoms/Button";
import {
  ScaleIcon,
  DocumentIcon,
  BuildingLibraryIcon,
  DocumentCheckIcon,
  GlobeAltIcon,
  HomeIcon,
  BanknotesIcon,
  ShieldCheckIcon,
  ChartBarIcon,
  CheckBadgeIcon,
  HeartIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";
import { staggerContainer, fadeVariants, slideUp } from "@/lib/motion";
import AccentHeading from "../atoms/AccentHeading";
import MainHeadline from "../atoms/MainHeadline";

// Updated allServices array (for service list/component)
const allServices = [
  { 
    title: "Criminal Law", 
    description: "Comprehensive criminal defense services for clients accused of offenses under Ethiopian law.", 
    icon: ScaleIcon, 
    slug: "criminal-law" 
  },
  { 
    title: "Construction Law", 
    description: "Legal support for construction contracts, disputes, and compliance in Ethiopia.", 
    icon: BuildingLibraryIcon, 
    slug: "construction-law" 
  },
  { 
    title: "Litigation & Arbitration", 
    description: "Expert litigation and arbitration services for business and individual disputes.", 
    icon: CheckBadgeIcon, 
    slug: "litigation-arbitration" 
  },
  { 
    title: "Labour Law", 
    description: "Comprehensive labour law services for employers and employees in Ethiopia.", 
    icon: UserGroupIcon, 
    slug: "labour-law" 
  },
  { 
    title: "Investment Law", 
    description: "Legal support for foreign direct investment and joint ventures in Ethiopia.", 
    icon: GlobeAltIcon, 
    slug: "investment-law" 
  },
  { 
    title: "Property Taxes", 
    description: "Expert property tax appeals and optimization for Ethiopian property owners.", 
    icon: HomeIcon, 
    slug: "property-taxes" 
  },
  { 
    title: "Family Law", 
    description: "Sensitive family law services including divorce, custody, and adoption in Ethiopia.", 
    icon: HeartIcon, 
    slug: "family-law" 
  },
  { 
    title: "Succession Case", 
    description: "Expert handling of inheritance disputes and succession planning in Ethiopia.", 
    icon: DocumentIcon, 
    slug: "succession-case" 
  },
];
const INITIAL_COUNT = 6;

export const ServiceSection = () => {
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);

  const loadMore = () => {
    setVisibleCount((prev) => Math.min(prev + 3, allServices.length));
  };

  const visibleServices = allServices.slice(0, visibleCount);
  const hasMore = visibleCount < allServices.length;

  return (
    <section className="bg-background-light dark:bg-background-dark py-16 lg:py-24">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.p
            variants={fadeVariants}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="text-sm text-gray-500 dark:text-gray-400 uppercase tracking-wider"
          >
        <AccentHeading size="sm" gradient="linear-gradient(90deg, #4361EE 0%, #3A0CA3 100%)">
          Practice Areas
        </AccentHeading>
            
          </motion.p>
          <MainHeadline 
              
              gradientStyle="partial"
              size="lg"
              className=" text-3xl sm:text-4xl lg:text-5xl font-bold text-text-light dark:text-text-dark mt-2 mb-2"

            >
              Tackling Your Toughest Tax Solution
            </MainHeadline>
          
        </div>

        {/* Grid with Load More */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence>
            {visibleServices.map((service, index) => (
              <motion.div
                key={index}
                layout
                initial="hidden"
                animate="visible"
                exit="hidden"
                variants={index < INITIAL_COUNT ? fadeVariants : slideUp}
                className="contents"
              >
                <ServiceCard
                  title={service.title}
                  description={service.description}
                  icon={service.icon}
                  // dark={service.dark} // Removed as 'dark' property does not exist on service objects
                  slug={service.slug} // ← PASS
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Load More Button */}
        <AnimatePresence>
          {hasMore && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="text-center mt-12"
            >
              <SolidButton color="accent" size="lg" onClick={loadMore}>
                View More Services
              </SolidButton>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};