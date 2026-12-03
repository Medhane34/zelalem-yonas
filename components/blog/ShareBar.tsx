// components/blog/ShareBar.tsx
'use client';

import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRightIcon,
  CheckIcon,
  EnvelopeIcon,
  LinkIcon,
  PrinterIcon,
} from '@heroicons/react/24/outline';

interface ShareBarProps {
  /** Absolute, canonical article URL. */
  url: string;
  title: string;
  className?: string;
}

const chip =
  'inline-flex items-center gap-1.5 rounded-full border border-gray-200 px-3 py-1.5 text-xs font-medium text-text-light/70 transition-colors hover:border-brand-300 hover:text-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 dark:border-white/15 dark:text-text-dark/70 dark:hover:border-brand-600 dark:hover:text-brand-400';

export const ShareBar = ({ url, title, className = '' }: ShareBarProps) => {
  const [copied, setCopied] = useState(false);
  const timeout = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timeout.current), []);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.clearTimeout(timeout.current);
      timeout.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard permissions can be blocked; nothing else to do here.
    }
  };

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  const encodedText = encodeURIComponent(`${title} ${url}`);

  const socialLinks = [
    {
      label: 'LinkedIn',
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    },
    {
      label: 'Telegram',
      href: `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`,
    },
    {
      label: 'WhatsApp',
      href: `https://wa.me/?text=${encodedText}`,
    },
  ];

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      <button type="button" onClick={copyLink} className={chip}>
        {copied ? (
          <CheckIcon className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <LinkIcon className="h-3.5 w-3.5" aria-hidden="true" />
        )}
        {copied ? 'Copied' : 'Copy link'}
      </button>

      {socialLinks.map((social) => (
        <a
          key={social.label}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          className={chip}
        >
          {social.label}
          <ArrowUpRightIcon className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      ))}

      <a
        href={`mailto:?subject=${encodedTitle}&body=${encodedUrl}`}
        className={chip}
      >
        <EnvelopeIcon className="h-3.5 w-3.5" aria-hidden="true" />
        Email
      </a>

      <button type="button" onClick={() => window.print()} className={chip}>
        <PrinterIcon className="h-3.5 w-3.5" aria-hidden="true" />
        Print
      </button>

      <span aria-live="polite" className="sr-only">
        {copied ? 'Link copied to clipboard' : ''}
      </span>
    </div>
  );
};
