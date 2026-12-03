import { OurStorySection } from "@/components/organisms/about/OurStorySection";
import { QuoteSection } from "@/components/organisms/about/QuoteSection";
import { ValuesSection } from "@/components/organisms/about/ValuesSection";
import { TeamSection } from "@/components/organisms/about/TeamSection";
import { title } from "@/components/primitives";
import { HorizontalContactForm } from "@/components/forms/HorizontalContactForm";
import { HeroSection } from "@/components/organisms/HeroSection";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description: "Established in 2010, we are a full-service law firm in Addis Ababa with 15+ attorneys serving Ethiopia.",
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
  heroImage="/about hero.jpg"  // Use top pick
  imageAlt="Zelalem & Yonas team in consultation"
 
  ctaButtons={[
    { text: "Meet Our Team", href: "/about#team", variant: "brand" },
    { text: "Our Story", href: "/about#story", variant: "outline" },
  ]}
/>
    <div className="container mx-auto px-4 py-8" id="ourstory">
  <OurStorySection />
  <div  id="ourvalue">
<ValuesSection />
  </div>
  
    </div>
    <div className="di" id="motto">
<QuoteSection />
    </div>

    <div className="container mx-auto px-4 py-8" id="team">
    <TeamSection />
    <HorizontalContactForm
        title="Contact Us Today"
        subtext="Our team is here to answer any questions—reach out for a free consultation."
        
        pageType="contact"
        formId="contact-cta"
        buttonText={"book consultaition"}/>
    </div>
    
    
    </>
  );
}
