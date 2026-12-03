// components/blog/TableOfContents.tsx
'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ChevronDownIcon,
  ListBulletIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';
import clsx from 'clsx';

import type { TocItem } from '@/lib/blog/toc';

/** Sticky navbar height (h-16) plus breathing room. */
const SCROLL_OFFSET = 96;

/** Minimum gap between scroll measurements (ms). */
const THROTTLE_MS = 80;

interface TableOfContentsProps {
  toc: TocItem[];
  /** `desktop` = always-open rail, `mobile` = sticky pill + bottom sheet. */
  variant?: 'desktop' | 'mobile';
}

/** Scroll-based scrollspy + whole-page reading progress. */
const useReadingState = (tocKey: string) => {
  const [activeId, setActiveId] = useState('');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const ids = tocKey ? tocKey.split('|') : [];
    if (ids.length === 0) return;

    const measure = () => {
      const elements = ids
        .map((id) => document.getElementById(id))
        .filter((element): element is HTMLElement => element !== null);

      if (elements.length === 0) return;

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 8;

      if (atBottom) {
        setActiveId(elements[elements.length - 1].id);
      } else {
        // Last heading whose top has crossed the offset → the current section.
        let nextId = elements[0].id;
        for (const element of elements) {
          if (element.getBoundingClientRect().top > SCROLL_OFFSET) break;
          nextId = element.id;
        }
        setActiveId(nextId);
      }

      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0);
    };

    let lastRun = 0;
    let timeout = 0;

    // Leading-edge time throttle (not rAF): background tabs freeze rAF and can
    // throttle timers for a minute, so every scroll measures immediately once the
    // throttle window has passed. A single trailing timer catches the final
    // position when scrolling stops, and is never reset by later events.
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
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    document.addEventListener('visibilitychange', schedule);

    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      document.removeEventListener('visibilitychange', schedule);
    };
  }, [tocKey]);

  return { activeId, progress };
};

interface TocListProps {
  toc: TocItem[];
  activeId: string;
  progress: number;
  className?: string;
  onSelect?: () => void;
}

const TocList = ({ toc, activeId, progress, className, onSelect }: TocListProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const activeRef = useRef<HTMLAnchorElement | null>(null);

  // Keep the active item visible inside the TOC's own scroll container.
  useEffect(() => {
    const container = containerRef.current;
    const active = activeRef.current;
    if (!container || !active) return;

    const box = container.getBoundingClientRect();
    const item = active.getBoundingClientRect();
    if (item.top < box.top || item.bottom > box.bottom) {
      container.scrollTop += item.top - box.top - box.height / 2 + item.height / 2;
    }
  }, [activeId]);

  return (
    <div
      ref={containerRef}
      className={clsx('relative overflow-y-auto scrollbar-hide', className ?? 'max-h-[70vh]')}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-[2px] rounded-full bg-gray-200 dark:bg-white/10"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 w-[2px] rounded-full bg-brand-500 transition-[height] duration-150"
        style={{ height: `${progress}%` }}
      />
      <ul className="space-y-0.5">
        {toc.map((item) => {
          const isActive = item.id === activeId;
          return (
            <li key={item.id} className="relative">
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-500 ring-2 ring-white dark:ring-gray-900"
                />
              )}
              <a
                ref={
                  isActive
                    ? (element) => {
                        activeRef.current = element;
                      }
                    : undefined
                }
                href={`#${item.id}`}
                aria-current={isActive ? 'true' : undefined}
                onClick={onSelect}
                title={item.title}
                style={{ paddingLeft: 16 + (item.level - 1) * 12 }}
                className={clsx(
                  'block rounded-md py-1.5 pr-2 text-sm leading-snug transition-colors',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500',
                  isActive
                    ? 'bg-brand-50 font-semibold text-brand-700 dark:bg-brand-900/20 dark:text-brand-300'
                    : 'text-text-light/60 hover:bg-gray-50 hover:text-brand-600 dark:text-text-dark/60 dark:hover:bg-white/5 dark:hover:text-brand-400',
                )}
              >
                <span className="line-clamp-2">{item.title}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export const TableOfContents = ({ toc, variant = 'desktop' }: TableOfContentsProps) => {
  const prefersReducedMotion = useReducedMotion();
  const tocKey = toc.map((item) => item.id).join('|');
  const { activeId, progress } = useReadingState(tocKey);
  const [isOpen, setIsOpen] = useState(false);

  const activeItem = toc.find((item) => item.id === activeId) ?? toc[0];

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  if (toc.length === 0) return null;

  if (variant === 'mobile') {
    return (
      <>
        {/* Reading progress strip under the navbar */}
        <div aria-hidden="true" className="fixed inset-x-0 top-16 z-40 h-0.5 bg-transparent lg:hidden">
          <div
            className="h-full bg-brand-500 transition-[width] duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Sticky pill showing the current section */}
        <div className="fixed inset-x-0 bottom-0 z-40 px-4 pb-4 lg:hidden">
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-expanded={isOpen}
            aria-controls="mobile-toc-panel"
            className="mx-auto flex w-full max-w-md items-center justify-between gap-3 rounded-full border border-gray-200 bg-white/95 px-4 py-2.5 text-left shadow-lg backdrop-blur focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 dark:border-white/10 dark:bg-gray-900/95"
          >
            <span className="flex min-w-0 items-center gap-2">
              <ListBulletIcon className="h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" />
              <span className="truncate text-sm font-semibold text-text-light dark:text-text-dark">
                {activeItem?.title ?? 'Table of contents'}
              </span>
            </span>
            <ChevronDownIcon className="h-4 w-4 shrink-0 rotate-180 text-text-light/60 dark:text-text-dark/60" />
          </button>
        </div>

        {isOpen && (
            <div className="fixed inset-0 z-50 lg:hidden">
              <button
                type="button"
                aria-label="Close table of contents"
                onClick={() => setIsOpen(false)}
                className="absolute inset-0 bg-black/40 backdrop-blur-sm"
              />
              <motion.div
                id="mobile-toc-panel"
                role="dialog"
                aria-modal="true"
                aria-label="Table of contents"
                initial={prefersReducedMotion ? false : { y: '100%' }}
                animate={{ y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.22,
                  ease: 'easeOut',
                }}
                className="absolute inset-x-0 bottom-0 max-h-[70vh] rounded-t-2xl border-t border-gray-200 bg-white px-5 pb-6 pt-4 shadow-2xl dark:border-white/10 dark:bg-gray-900"
              >
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-sm font-bold text-text-light dark:text-text-dark">
                    On this page
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close table of contents"
                    className="rounded-md p-1 text-text-light/60 transition-colors hover:bg-gray-100 hover:text-text-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 dark:text-text-dark/60 dark:hover:bg-white/10 dark:hover:text-text-dark"
                  >
                    <XMarkIcon className="h-5 w-5" />
                  </button>
                </div>

                <TocList
                  toc={toc}
                  activeId={activeId}
                  progress={progress}
                  className="max-h-[50vh]"
                  onSelect={() => setIsOpen(false)}
                />
              </motion.div>
            </div>
        )}
      </>
    );
  }

  return (
    <motion.nav
      aria-label="Table of contents"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.3 }}
      className="w-full"
    >
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-text-light/50 dark:text-text-dark/50">
        On this page
      </p>
      <TocList toc={toc} activeId={activeId} progress={progress} className="max-h-[70vh]" />
    </motion.nav>
  );
};
