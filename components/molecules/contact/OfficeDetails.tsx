// components/molecules/contact/OfficeDetails.tsx
"use client";

import { motion } from "framer-motion";
import { fadeVariants } from "@/lib/motion";
import { Icon } from "@/components/atoms/Icon";
import { Link } from "@/components/atoms/Link";

export const OfficeDetails = () => {
  const officeInfo = {
    address: {
      line1: "Megengna 24, Sisay Bldg, Office #205",
      /* line2: "Law District, City, State 12345", */
      mapLink: "https://maps.google.com/?q=123+Legal+Avenue+Suite+500"
    },
    contact: {
      phone: "0921020290 | 0937443961",
      email: "info@zaylawethiopia.com.et",
      emergency: "0921020290"
    },
    hours: {
      weekdays: "Monday - Friday: 9:00 AM - 6:00 PM",
      saturday: "Saturday: 10:00 AM - 2:00 PM",
      sunday: "Sunday: Closed"
    },
    features: [
      "Free parking available",
      "Wheelchair accessible",
      "Multilingual staff",
      "Confidential meeting rooms",
      "Secure document handling"
    ]
  };

  return (
    <motion.div
      variants={fadeVariants}
      className="space-y-8"
    >
      {/* Office Location */}
      <div className="space-y-4">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-12 h-12 bg-brand-100 dark:bg-brand-900/30 rounded-xl flex items-center justify-center">
            <Icon name="MapPinIcon" size="md" className="text-brand-600 dark:text-brand-400" />
          </div>
          <div className="flex-1">
            
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Our Office Location
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-1">
              {officeInfo.address.line1}
            </p>
            {/* <p className="text-gray-600 dark:text-gray-400 mb-3">
              {officeInfo.address.line2}
            </p> */}
            <Link
              href={officeInfo.address.mapLink}
              variant="accent"
              size="sm"
              target="_blank"
              rel="noopener noreferrer"
            >
              Get Directions →
            </Link>
          </div>
        </div>
      </div>

      {/* Contact Information */}
      <div className="space-y-4">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-12 h-12 bg-brand-100 dark:bg-brand-900/30 rounded-xl flex items-center justify-center">
            <Icon name="PhoneIcon" size="md" className="text-brand-600 dark:text-brand-400" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Contact Information
            </h3>
            <div className="space-y-2">
              <p className="text-gray-600 dark:text-gray-400">
                <strong>Main:</strong> {officeInfo.contact.phone}
              </p>
              <p className="text-gray-600 dark:text-gray-400">
                <strong>Email:</strong> {officeInfo.contact.email}
              </p>
              <p className="text-sm text-accent-600 dark:text-accent-400">
                <strong>Emergency:</strong> {officeInfo.contact.emergency}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Office Hours */}
      <div className="space-y-4">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-12 h-12 bg-brand-100 dark:bg-brand-900/30 rounded-xl flex items-center justify-center">
            <Icon name="ClockIcon" size="md" className="text-brand-600 dark:text-brand-400" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Office Hours
            </h3>
            <div className="space-y-1 text-gray-600 dark:text-gray-400">
              <p>{officeInfo.hours.weekdays}</p>
              <p>{officeInfo.hours.saturday}</p>
              <p>{officeInfo.hours.sunday}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Office Features */}
      {/* <div className="space-y-4">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-12 h-12 bg-brand-100 dark:bg-brand-900/30 rounded-xl flex items-center justify-center">
            <Icon name="CheckBadgeIcon" size="md" className="text-brand-600 dark:text-brand-400" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
              Office Features
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {officeInfo.features.map((feature, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-accent-500 rounded-full"></div>
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div> */}
    </motion.div>
  );
};