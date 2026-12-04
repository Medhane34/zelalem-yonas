"use client";

import AccentHeading from "@/components/atoms/AccentHeading";
import MainHeadline from "@/components/atoms/MainHeadline";
import { motion } from "framer-motion";
import { ImageAtom } from "@/components/atoms/Image";

export const OurStorySection = () => {
  const features = [
    "Proven Case Results",
    "Custom Legal Strategies",
    "Multi-Jurisdiction Expertise",
    "Innovative Dispute Resolution",
    "Reliable Guidance",
    "Long-Term Client Support",
  ];

  // Simple variants as fallback
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true }
  };

  return (
    <section className="py-20 bg-background-light dark:bg-background-dark">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* TEXT COLUMN */}
          <motion.div
            {...fadeInUp}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="space-y-6">
              <AccentHeading size="sm" gradient="linear-gradient(90deg, #4361EE 0%, #3A0CA3 100%)">
                About us
              </AccentHeading>
              <MainHeadline

                gradientStyle="partial"
                size="lg"
                className="mb-2"
                align="left"
              >
                Unlock Our Expertise for Your Success
              </MainHeadline>

              {/* <h1 className="text-4xl font-bold text-gray-900 dark:text-white leading-tight">
                {" "}
                <span className="text-accent-600 dark:text-accent-400">
                  
                </span>
              </h1> */}

              <p className="text-lg leading-relaxed text-gray-700 dark:text-gray-300">
                With more than 15 years navigating Ethiopian law, Zelalem & Yonas Law Office blends compassion and innovation to deliver tailored solutions. From startups to families, we turn complex challenges into clear results, serving Addis Ababa and beyond.
              </p>
            </div>

            {/* Features List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-6 h-6 bg-accent-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <span className="text-gray-800 dark:text-gray-200 font-medium">
                    {feature}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* IMAGE COLUMN */}
          <motion.div
            {...fadeInUp}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            {/* Use ImageAtom to render a public image from /public. Filename contains a space so encode it */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-gray-200 dark:bg-gray-700 ">
              <ImageAtom
                src="/our%20story.jpg"
                alt="Our Story - Zelalem & Yonas Law Office"
                width={1200}
                height={720}
                className="h-96 w-full rounded-2xl object-cover"
                priority={false}
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};