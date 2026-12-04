// components/organisms/about/ValuesSection.tsx
"use client";

import { ValueCard } from "@/components/molecules/";
import AccentHeading from "@/components/atoms/AccentHeading";
import MainHeadline from "@/components/atoms/MainHeadline";


export const ValuesSection = () => {
  const values = [
    {
      id: 1,
      title: "Client-Centered Approach",
      description: "We prioritize your unique legal needs with personalized strategies.",
      icon: "UserIcon",
      offset: true
    },
    {
      id: 2, 
      title: "Integrity & Transparency",
      description: "We maintain the highest ethical standards with honest communication.",
      icon: "ShieldCheckIcon",
      offset: false
    },
    {
      id: 3,
      title: "Excellence & Expertise", 
      description: "Our team brings deep legal knowledge to every case.",
      icon: "AcademicCapIcon",
      offset: true
    },
    {
      id: 4,
      title: "Confidentiality",
      description: "Confidentiality is the foundation of every client relationship. Your trust is our priority, guaranteed by legal privilege and ethical duty.",
      icon: "LockClosedIcon",
      offset: false
    }
  ];

  return (
    <section className="py-20 bg-background-light dark:bg-background-dark">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-20">
         <AccentHeading size="sm" gradient="linear-gradient(90deg, #4361EE 0%, #3A0CA3 100%)">
          Our Core Values
        </AccentHeading>
          
           <MainHeadline 
              
              gradientStyle="partial"
              size="lg"
              className="mb-2"
            >
              The Foundation of Excellence & Integrity
            </MainHeadline>
        </div>

        {/* Cards without motion. Vertical offset lives in ValueCard only. */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-start  p-4">
          {values.map((value, index) => (
            <div key={value.id} className="p-2">
              <ValueCard value={value} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};