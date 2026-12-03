import { FAQAccordion } from "@/components/organisms/faq/FAQAccordion";
import { FAQCategories } from "@/components/organisms/faq/FAQCategories";
import { HeroSection } from "@/components/organisms/HeroSection";
import { title } from "@/components/primitives";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers to frequently asked legal questions about divorce, investment, criminal law, and more in Ethiopia.",
  openGraph: {
    images: ["/og-faq.jpg"],
  },
  alternates: {
    canonical: "/faq",
  },
};

export default function FaqPage() {
  return (
    <><HeroSection
      title="Contact Us Today for Legal Guidance"
      subtitle="Our team is ready to answer your questions—reach out for a free consultation with one of our experienced attorneys in Addis Ababa. Whether it's a quick call or in-depth discussion, we're here to help."
      heroImage="/images/hero-contact.jpg" // Use top pick
      imageAlt="Attorney ready for consultation"
      
      ctaButtons={[
        { text: "Contact Now", href: "#contact-form", variant: "brand" },
        { text: "Office Locations", href: "/locations", variant: "outline" },
      ]} /><FAQCategories />
      <FAQAccordion/>
      </>
  );
}
