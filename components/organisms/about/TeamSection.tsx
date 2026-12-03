// components/organisms/about/TeamSection.tsx - UPDATED
"use client";

import AccentHeading from "@/components/atoms/AccentHeading";
import MainHeadline from "@/components/atoms/MainHeadline";
import { ImageAtom } from '@/components/atoms/Image';

export const TeamSection = () => {
  const teamMembers = [
    {
      id: 1,
      name: "Zelalem Teka Sima",
      title: "Partner",
      specialization: "Civil Litigation",
      experience: "15 years",
      image: "/avatars/team-1.jpeg",
      link: "/team/zelalem-teka-sima"
    },
    {
      id: 2,
      name: "Yonas Jarsa Amele",
      title: "Partner",
      specialization: "Business Law",
      experience: "7 years",
      // avatar-3d-3.jpeg is not present in public/avatars — use an existing file
      image: "/avatars/team-2.jpeg",
      link: "/team/yonas-jarse-amele"
    },
    /* {
      id: 3,
      name: "Sara Johnson",
      title: "Associate Attorney",
      specialization: "Family Law",
      experience: "8+ years",
      // fall back to an avatar present in public/avatars
      image: "/avatars/avatar-3d-5.jpeg",
      link: "/team/sara"
    },
    {
      id: 4,
      name: "Michael Chen",
      title: "Legal Counsel",
      specialization: "Real Estate",
      experience: "10+ years",
      image: "/avatars/avatar-1.png",
      link: "/team/michael"
    } */
  ];

  return (
    <section className="py-20 bg-background-light dark:bg-background-dark">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <AccentHeading size="sm" gradient="linear-gradient(90deg, #4361EE 0%, #3A0CA3 100%)">
          Our Team
        </AccentHeading>
          <MainHeadline 
              
              gradientStyle="partial"
              size="lg"
              className="mb-2"
            >
             Meet Our Legal Experts 
            </MainHeadline>
          
          {/* <p className="text-lg text-gray-700 dark:text-gray-300">
            Our team of experienced attorneys brings decades of combined legal expertise.
          </p> */}
        </div>

        {/* Centered team member cards for 2 members */}
        <div className="flex justify-center gap-18">
          {teamMembers.map((member) => (
            <div key={member.id} className="group relative text-center">
              <div className="relative mb-20">
                <ImageAtom
                  src={member.image}
                  alt={member.name}
                  width={192}
                  height={192}
                  className="w-48 h-48 rounded-full mx-auto border-4 border-white shadow-lg object-cover"
                />
                <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 w-56 bg-white dark:bg-gray-800 rounded-xl p-2 shadow-lg border border-gray-200 dark:border-gray-700">
                  <h3 className="text-base font-bold text-gray-900 dark:text-white mb-1">
                    {member.name}
                  </h3>
                  <p className="text-xs text-brand-600 dark:text-brand-400 font-medium mb-1">
                    {member.title}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-2 leading-tight">
                    {member.specialization} • {member.experience}
                  </p>
                  <a 
                    href={member.link} 
                    className="text-xs font-semibold text-accent-600 hover:text-accent-700 transition-colors"
                  >
                    Learn More →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};332