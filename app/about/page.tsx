import { OurStorySection } from "@/components/organisms/about/OurStorySection";
import { QuoteSection } from "@/components/organisms/about/QuoteSection";
import { ValuesSection } from "@/components/organisms/about/ValuesSection";
import { TeamSection } from "@/components/organisms/about/TeamSection";
import { AboutStatsBand } from "@/components/organisms/about/AboutStatsBand";
import { ApproachSection } from "@/components/organisms/about/ApproachSection";
import { AboutFAQSection } from "@/components/organisms/about/AboutFAQSection";
import { HorizontalContactForm } from "@/components/forms/HorizontalContactForm";
import { HeroSection } from "@/components/organisms/HeroSection";
import { ClientsSection } from "@/components/organisms/ClientsSection";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Established in 2010, we are a full-service law firm in Addis Ababa with 15+ attorneys serving Ethiopia.",
  openGraph: {
    images: ["/og-about.jpg"],
  },
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <HeroSection
        title="Trusted Legal Partners in Ethiopia"
        subtitle="For over 15 years, Zelalem & Yonas has provided compassionate, results-driven advocacy for families and businesses across Addis Ababa and beyond. Our team combines deep local knowledge with global strategies to protect what matters most to you."
        heroImage="/about hero.jpg"
        imageAlt="Zelalem & Yonas team in consultation"
        ctaButtons={[
          { text: "Meet Our Team", href: "/about#team", variant: "brand" },
          { text: "Our Story", href: "/about#story", variant: "outline" },
        ]}
      />

      <AboutStatsBand />

      {/* A1: anchors match the hero CTAs and clear the sticky navbar. */}
      <div id="story" className="scroll-mt-16">
        <OurStorySection />
      </div>

      <div
        id="values"
        className="scroll-mt-16 border-y border-gray-200/70 dark:border-gray-700/60"
      >
        <ValuesSection />
      </div>

      <div id="motto" className="scroll-mt-16">
        <QuoteSection />
      </div>

      <div id="approach" className="scroll-mt-16">
        <ApproachSection />
      </div>

      <div id="team" className="scroll-mt-16">
        <TeamSection />
      </div>

      <div id="clients" className="scroll-mt-16">
        <ClientsSection
          clients={[
            {
              id: "1",
              name: "Client A",
              logo: "/logo-1.jpeg",
              alt: "Client A logo",
              width: 100,
            },
            {
              id: "2",
              name: "Client B",
              logo: "/logo-2.jpeg",
              alt: "Client B logo",
              width: 110,
            },
            // Placeholder: no logo file exists in /public yet.
            {
              id: "3",
              name: "Client C",
              alt: "Client C logo (placeholder)",
              width: 120,
            },
            // Placeholder: no logo file exists in /public yet.
            {
              id: "4",
              name: "Client D",
              alt: "Client D logo (placeholder)",
              width: 110,
            },
          ]}
        />
      </div>

      <div id="faq" className="scroll-mt-16">
        <AboutFAQSection />
      </div>

      <div id="contact" className="scroll-mt-16">
        <HorizontalContactForm
          title="Contact Us Today"
          subtext="Our team is here to answer any questions—reach out for a free consultation."
          pageType="contact"
          formId="contact-cta"
          buttonText={"book consultation"}
        />
      </div>
    </>
  );
}
