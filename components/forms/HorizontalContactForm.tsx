// components/forms/HorizontalContactForm.tsx
"use client";

import type { FormField } from "@/types/services";
import { Paragraph } from "../atoms";
import MainHeadline from "../atoms/MainHeadline";
import { ContactForm } from "./ContactForm";
import { ServiceCTAForm } from "./ServiceCTAForm";
import { OfficeDetails } from "@/components/molecules/contact/OfficeDetails";

interface HorizontalContactFormProps {
  title: string;
  subtext: string;
  buttonText: string;
  pageType: string;
  formId: string;
  serviceSlug?: string;
  /** When provided, the practice-specific fields replace the generic form. */
  formFields?: FormField[];
}

export const HorizontalContactForm = ({
  title,
  subtext,
  pageType,
  formId,
  serviceSlug,
  formFields,
}: HorizontalContactFormProps) => {
  return (
    <section className="py-20 bg-background-light dark:bg-background-dark">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start  p-4">

          {/* Left Column: Office Details */}
          <div className="space-y-8  p-4">
            {/* Section Header */}
            <div className="space-y-4">
               <MainHeadline
              gradientStyle="partial"
              size="lg"
              className="mb-2"
              align="left"
            >
              {title}
            </MainHeadline>

              <Paragraph className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                {subtext}
              </Paragraph>
            </div>

            {/* Office Details Card */}
            <OfficeDetails />
          </div>

          {/* Right Column: Contact Form */}
          <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 lg:p-10 shadow-card border border-gray-200 dark:border-gray-700 ">
            {formFields && formFields.length > 0 ? (
              <ServiceCTAForm
                serviceSlug={serviceSlug ?? ""}
                pageType={pageType}
                formId={formId}
                formFields={formFields}
              />
            ) : (
              <ContactForm
                serviceSlug={serviceSlug}
                formId={formId}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
