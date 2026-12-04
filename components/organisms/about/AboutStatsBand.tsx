// components/organisms/about/AboutStatsBand.tsx
"use client";

import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface Stat {
  label: string;
  value: number;
  suffix?: string;
}

// Same figures the home page shows. Kept local so this page has no extra fetch.
const stats: Stat[] = [
  { label: "Cases Won", value: 500, suffix: "+" },
  { label: "Clients Served", value: 100, suffix: "+" },
  { label: "Years of Practice", value: 15 },
  { label: "Client Satisfaction", value: 95, suffix: "%" },
];

const Counter = ({ value, suffix = "" }: { value: number; suffix?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const count = useMotionValue(0);
  const spring = useSpring(count, { stiffness: 80, damping: 30 });
  const [display, setDisplay] = useState("0");
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  useEffect(() => {
    if (isInView) {
      count.set(value);
    }
  }, [isInView, count, value]);

  useEffect(() => {
    const unsubscribe = spring.on("change", (latest) => {
      setDisplay(Math.round(latest).toString());
    });
    return unsubscribe;
  }, [spring]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
};

export const AboutStatsBand = () => {
  return (
    <section
      aria-label="Our firm at a glance"
      className="border-b border-gray-200/70 bg-background-light dark:border-gray-700/60 dark:bg-background-dark"
    >
      <div className="container mx-auto px-4">
        <motion.dl
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-2 gap-y-8 py-10 md:grid-cols-4"
        >
          {/* dt before dd in the DOM (valid dl markup); order-* keeps the
              number above its label visually. */}
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col px-4 text-center">
              <dt className="order-2 mt-2 text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400 sm:text-sm">
                {stat.label}
              </dt>
              <dd className="order-1 text-3xl font-bold text-brand-600 dark:text-accent-400 sm:text-4xl">
                <Counter value={stat.value} suffix={stat.suffix} />
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
};
