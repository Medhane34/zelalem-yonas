// components/molecules/TeamGrid.tsx
"use client";

import { motion } from "framer-motion";
import { staggerContainer } from "@/lib/motion";
import { TeamMemberCard } from "./TeamMemberCard";

export const TeamGrid = () => {
  // -------------------------------------------------
  // 2 real members (the other two are just placeholders
  // for the design – you can delete them later)
  // -------------------------------------------------
  const teamMembers = [
    {
      id: 1,
      name: "Zelalem Teka Sima",
      title: "Senior Partner",
      specialization: "Business Law",
      experience: "15 years",
      image: "/images/team/zelalem.jpg",
      link: "/team/zelalem",
    },
    {
      id: 2,
      name: "Yonas Jarse Amele",
      title: "Managing Partner",
      specialization: "Business Law",
      experience: "7 years",
      image: "/images/team/yonas.jpg",
      link: "/team/yonas",
    },
    // you can add more later – the grid will keep centering
  ];

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-50px" }}
      className="
        flex                /* flex instead of grid */
        flex-wrap
        justify-center      /* horizontal center */
        items-center        /* vertical center (if you want it) */
        gap-8               /* same spacing as before */
        px-4
        py-12
      "
    >
      {teamMembers.map((member, index) => (
        <TeamMemberCard key={member.id} member={member} index={index} />
      ))}
    </motion.div>
  );
};