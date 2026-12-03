// components/service-detail/SectionNav.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import clsx from "clsx";

export interface SectionNavItem {
  id: string;
  label: string;
}

interface SectionNavProps {
  sections: SectionNavItem[];
  contactUrl: string;
}

/** Sticky navbar (h-16) plus the in-page bar itself. */
const SCROLL_OFFSET = 160;

/** Minimum gap between scroll measurements (ms). */
const THROTTLE_MS = 80;

export const SectionNav = ({ sections, contactUrl }: SectionNavProps) => {
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState(sections[0]?.id ?? "");
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const listRef = useRef<HTMLDivElement | null>(null);
  const idsKey = sections.map((section) => section.id).join("|");

  useEffect(() => {
    const ids = idsKey ? idsKey.split("|") : [];
    if (ids.length === 0) return;

    let lastRun = 0;
    let timeout = 0;

    const measure = () => {
      setVisible(window.scrollY > 320);

      const elements = ids
        .map((id) => document.getElementById(id))
        .filter((element): element is HTMLElement => element !== null);

      if (elements.length > 0) {
        const atBottom =
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 8;

        if (atBottom) {
          setActiveId(elements[elements.length - 1].id);
        } else {
          // Last section whose top has crossed the offset → the current one.
          let nextId = elements[0].id;
          for (const element of elements) {
            if (element.getBoundingClientRect().top > SCROLL_OFFSET) break;
            nextId = element.id;
          }
          setActiveId(nextId);
        }
      }

      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0);
    };

    const schedule = () => {
      const now = performance.now();
      if (now - lastRun >= THROTTLE_MS) {
        lastRun = now;
        measure();
        return;
      }

      if (timeout) return;
      timeout = window.setTimeout(() => {
        timeout = 0;
        lastRun = performance.now();
        measure();
      }, THROTTLE_MS);
    };

    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [idsKey]);

  // Keep the active pill visible inside the horizontally scrolling list.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const active = list.querySelector<HTMLElement>('[aria-current="true"]');
    if (!active) return;

    const box = list.getBoundingClientRect();
    const item = active.getBoundingClientRect();
    if (item.left < box.left || item.right > box.right) {
      list.scrollLeft += item.left - box.left - 16;
    }
  }, [activeId]);

  if (sections.length === 0) return null;

  return (
    <div className="fixed inset-x-0 top-16 z-40">
      {/* Reading progress */}
      <div aria-hidden="true" className="h-0.5 w-full bg-transparent">
        <div
          className="h-full bg-brand-500 transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      <motion.nav
        aria-label="On this page"
        initial={false}
        animate={{ y: visible ? 0 : -12, opacity: visible ? 1 : 0 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: "easeOut" }}
        className={clsx(
          "border-b border-gray-200/80 bg-white/95 backdrop-blur dark:border-white/10 dark:bg-gray-900/95",
          !visible && "pointer-events-none",
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 sm:px-6">
          <div
            ref={listRef}
            className="scrollbar-hide flex flex-1 items-center gap-1 overflow-x-auto py-2"
          >
            {sections.map((section) => {
              const isActive = section.id === activeId;

              return (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={clsx(
                    "whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-medium transition-colors",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500",
                    isActive
                      ? "bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300"
                      : "text-text-light/70 hover:bg-gray-100 hover:text-text-light dark:text-text-dark/70 dark:hover:bg-white/5 dark:hover:text-text-dark",
                  )}
                >
                  {section.label}
                </a>
              );
            })}
          </div>

          <a
            href={contactUrl}
            className="hidden shrink-0 rounded-lg bg-brand-600 px-4 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 sm:inline-flex"
          >
            Book consultation
          </a>
        </div>
      </motion.nav>
    </div>
  );
};
