import { ContactMethods } from "@/components/contact/ContactMethods";
import { HorizontalContactForm } from "@/components/forms/HorizontalContactForm";
import { MapSection } from "@/components/organisms/contact/MapSection";
import { HeroSection } from "@/components/organisms/HeroSection";
import { title } from "@/components/primitives";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with our legal team in Addis Ababa. Bole Road, Office 301. Call +251 911 234 567.",
  openGraph: {
    images: ["/og-contact.jpg"],
  },
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <><HeroSection
      title="Contact Us Today for Legal Guidance"
      subtitle="Our team is ready to answer your questions—reach out for a free consultation with one of our experienced attorneys in Addis Ababa. Whether it's a quick call or in-depth discussion, we're here to help."
      heroImage="/contact hero.jpg" // Use top pick
      imageAlt="Attorney ready for consultation"
      
      ctaButtons={[
        { text: "Contact Now", href: "#contact-form", variant: "brand" },
        { text: "Office Locations", href: "#map", variant: "outline" },
      ]} />
      <div className="container mx-auto px-4 py-8">
   <ContactMethods />
   <div  id="form">
     <HorizontalContactForm
           title="Contact Us Today"
           subtext="Our team is here to answer any questions—reach out for a free consultation."
           pageType="contact"
           formId="contact-cta"
           buttonText={"book consultaition"}/>
   </div>
      </div>
      <div className="div" id="map">
       <MapSection/>
      </div>
     
      
      </>
  );
}
