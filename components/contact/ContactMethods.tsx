// components/organisms/contact/ContactMethods.tsx - NO ANIMATION VERSION
"use client";

import AccentHeading from "../atoms/AccentHeading";
import MainHeadline from "../atoms/MainHeadline";

export const ContactMethods = () => {
  const contactMethods = [
    {
      id: 1,
      icon: "PhoneIcon",
      title: "Phone Consultation",
      description: "Speak directly with our legal team for immediate assistance",
      details: "0921020290",
      availability: "Mon-Fri: 9:00 AM - 6:00 PM",
      cta: {
        text: "Call Now",
        action: "tel:+15551234567 | +251937443961"
      },
      accentColor: "brand"
    },
    {
      id: 2,
      icon: "EnvelopeIcon", 
      title: "Email Us",
      description: "Send us your case details for a comprehensive review",
      details: "info@zaylawethiopia.com.et",
      availability: "Response within 24 hours",
      cta: {
        text: "Send Email",
        action: "mailto:info@zaylawethiopia.com.et"
      },
      accentColor: "accent"
    },
    {
      id: 3,
      icon: "MapPinIcon",
      title: "Office Visit",
      description: "Schedule an in-person consultation at our office",
      details: "Megengna 24, Sisay Bldg, Office #205",
      availability: "By appointment only",
      cta: {
        text: "Get Directions",
        action: "https://maps.google.com/?q=123+Legal+Avenue+Suite+500"
      },
      accentColor: "brand"
    }
  ];

  return (
    <section className="py-16 bg-background-light dark:bg-background-dark">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-12">
            <AccentHeading size="sm" gradient="linear-gradient(90deg, #4361EE 0%, #3A0CA3 100%)">
          Multiple Ways to Connect
        </AccentHeading>
           <MainHeadline 
              
              gradientStyle="partial"
              size="lg"
              className="mb-2"
            >
        Choose the contact method that works best for you.

            </MainHeadline>
          
        </div>

        {/* Cards without motion - direct implementation */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {contactMethods.map((method) => (
            <div key={method.id} className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-700">
              {/* Icon */}
              <div className="w-16 h-16 bg-brand-100 dark:bg-brand-900/30 rounded-2xl flex items-center justify-center mb-6">
                <div className="w-8 h-8 bg-blue-500 rounded-lg"></div>
              </div>
              
              {/* Content */}
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                {method.title}
              </h3>
              
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                {method.description}
              </p>
              
              <div className="space-y-3 mb-6">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                  <p className="text-lg font-semibold text-gray-900 dark:text-white">
                    {method.details}
                  </p>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-gray-400 rounded-full mt-2"></div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {method.availability}
                  </p>
                </div>
              </div>
              
              <button className="w-full bg-brand-600 text-white py-3 rounded-lg font-semibold hover:bg-brand-700 transition-colors">
                {method.cta.text}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};