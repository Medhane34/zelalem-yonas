// app/blog/page.tsx
import React, { Suspense } from 'react';
import { HeroSection } from '@/components/organisms/HeroSection';
import BlogListClient from '@/components/blog/BlogListClient';
import { PublicationsSection } from '@/components/blog/PublicationsSection';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Blog",
  description: "Latest legal updates, case law, and guides on Ethiopian law. Criminal, family, investment, and more.",
  openGraph: {
    images: ["/og-blog.jpg"],
  },
  alternates: {
    canonical: "/blog",
  },
};
export default function BlogListPage() {
  return (
    <>
      <HeroSection
        title="Legal Insights & Updates"
        subtitle="Stay informed on the latest developments in law from our experts."
        heroImage="/images/hero-about.jpg"
        imageAlt="Zelalem & Yonas team in consultation"
        
        ctaButtons={[{ text: 'Meet Our Team', href: '/team', variant: 'brand' }, { text: 'Our Story', href: '/about#story', variant: 'outline' }]}
      />

  {/* PublicationsSection is a server component (fetches data during SSR) */}
  <PublicationsSection />

      <Suspense fallback={<div className="py-16"><div className="container mx-auto px-4">Loading blog...</div></div>}>
        <BlogListClient />
      </Suspense>
    </>
  );
}