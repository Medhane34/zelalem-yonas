// components/molecules/FooterNavigation.tsx
"use client";

import { motion } from "framer-motion";
import { staggerContainer, fadeVariants } from "@/lib/motion";
import { Link } from "@/components/atoms/Link";
import { OutlineButton } from "@/components/atoms/Button";

export const FooterNavigation = () => {
  const footerSections = [
    {
      title: "Firm",
      links: [
        { label: "Our Story", href: "/about#ourstory" },
        { label: "Our Team", href: "/about#team" },
        { label: "Our Values", href: "/about#ourvalue" },
        { label: "Our Motto", href: "/about#motto" }
      ]
    },
    {
      title: "Practice Areas",
      links: [
        { label: "Criminal Law", href: "/services/criminal-tax-law" },
        { label: "Labour Law", href: "/services/litigation-arbitration" },
        { label: "Family Law", href: "services/corporate-tax" },
        { label: "Construction Law", href: "/services/property-taxes" }
      ]
    },
    {
      title: "Resources",
      links: [
        { label: "Blog", href: "/blog" },
        { label: "Legal Resources", href: "/legal-resources" },
        { label: "FAQs", href: "/faq" }
      ]
    },
    {
      title: "Contact",
      links: [
        { label: "Get in Touch", href: "/contact#form" },
        { label: "Office Locations", href: "/contact#map" },
        { label: "Phone: +251921020290 | +251937443961 ", href: "tel:+251921020290" },
        { label: "Email: info@zaylawethiopia.com.et", href: "info@zaylawethiopia.com.et" }
      ],
      cta: true
    }
  ];

  return (
    <motion.div
      variants={staggerContainer}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12"
    >
      {footerSections.map((section, index) => (
        <motion.div
          key={section.title}
          variants={fadeVariants}
          custom={index}
          className="space-y-4"
        >
          <h4 className="text-lg font-semibold text-white mb-4">
            {section.title}
          </h4>
          <ul className="space-y-3">
            {section.links.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  variant="ghost"
                  size="sm"
                  className="text-gray-300 hover:text-white transition-colors duration-200"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          
          {/* CTA Button for Contact Section */}
          {section.cta && (
            <motion.div
              variants={fadeVariants}
              className="pt-4"
            >
              <OutlineButton
                color="accent"
                size="sm"
                className="w-full border-white/30 text-white hover:bg-white/10"
                href="/contact"
              >
                Schedule Consultation
              </OutlineButton>
            </motion.div>
          )}
        </motion.div>
      ))}
    </motion.div>
  );
};