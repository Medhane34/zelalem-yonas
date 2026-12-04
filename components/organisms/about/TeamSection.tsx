// components/organisms/about/TeamSection.tsx
"use client";

import AccentHeading from "@/components/atoms/AccentHeading";
import MainHeadline from "@/components/atoms/MainHeadline";
import { ImageAtom } from "@/components/atoms/Image";
import { teamDirectoryMembers as teamMembers } from "@/lib/team-directory";

export const TeamSection = () => {
  return (
    <section className="bg-background-light py-20 dark:bg-background-dark">
      <div className="container mx-auto max-w-7xl px-4">
        {/* Section Header */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <AccentHeading size="sm" gradient="linear-gradient(90deg, #4361EE 0%, #3A0CA3 100%)">
            Our Team
          </AccentHeading>
          <MainHeadline gradientStyle="partial" size="lg" className="mb-2">
            Meet Our Legal Experts
          </MainHeadline>
        </div>

        {/* Responsive grid: 1 → 2 → 4 columns, no horizontal overflow */}
        <div className="grid grid-cols-1 justify-items-center gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {teamMembers.map((member) => (
            <div key={member.id} className="group w-full max-w-[16rem] text-center">
              <ImageAtom
                src={member.image}
                alt={member.name}
                width={192}
                height={192}
                className="mx-auto h-44 w-44 rounded-full border-4 border-white object-cover shadow-lg sm:h-48 sm:w-48"
              />

              <div className="mx-auto -mt-8 w-56 rounded-xl border border-gray-200 bg-white p-4 shadow-lg dark:border-gray-700 dark:bg-gray-800">
                <h3 className="mb-1 text-base font-bold text-gray-900 dark:text-white">
                  {member.name}
                </h3>
                <p className="mb-1 text-xs font-medium text-brand-600 dark:text-brand-400">
                  {member.title}
                </p>
                <p className="mb-2 text-xs leading-tight text-gray-600 dark:text-gray-400">
                  {member.specialization} • {member.experience}
                </p>
                <a
                  href={member.link}
                  className="text-xs font-semibold text-accent-600 transition-colors hover:text-accent-700"
                >
                  Learn More →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
