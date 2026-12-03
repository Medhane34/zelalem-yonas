"use client";

import * as React from "react";
import { usePathname } from "next/navigation";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/organisms/Footer";
import { SpeedInsights } from "@vercel/speed-insights/next";

/**
 * Renders the public site shell (navbar, main, footer).
 * The embedded Sanity Studio at /studio owns the whole viewport, so it is
 * rendered bare, without the marketing chrome around it.
 */
export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const isBare =
    pathname?.startsWith("/studio") ||
    pathname?.startsWith("/sign-in") ||
    pathname?.startsWith("/sign-up");

  if (isBare) {
    return <>{children}</>;
  }

  return (
    <div className="relative flex flex-col h-screen">
      <Navbar />
      <main>
        {children}
        <SpeedInsights />
      </main>
      <Footer />
    </div>
  );
}
