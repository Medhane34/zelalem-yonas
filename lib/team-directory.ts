// lib/team-directory.ts
// The firm's roster, shared by the About "Our Team" section and the /team
// directory so both always show the same people, photos and titles.

export interface TeamDirectoryEntry {
  id: number;
  name: string;
  title: string;
  specialization: string;
  experience: string;
  image: string;
  link: string;
}

export const teamDirectoryMembers: TeamDirectoryEntry[] = [
  {
    id: 1,
    name: "Daniel Bekele",
    title: "Managing Partner",
    specialization: "Civil Litigation",
    experience: "15 years",
    image: "/avatars/avatar-3d-2.jpeg",
    link: "/team/daniel-bekele",
  },
  {
    id: 2,
    name: "Mekdes Tadesse",
    title: "Senior Associate",
    specialization: "Business Law",
    experience: "7 years",
    image: "/avatars/avatar-3d-4.jpeg",
    link: "/team/mekdes-tadesse",
  },
  {
    id: 3,
    name: "Hana Worku",
    title: "Associate Attorney",
    specialization: "Family Law",
    experience: "8+ years",
    image: "/avatars/avatar-3d-5.jpeg",
    link: "/team/hana-worku",
  },
  {
    id: 4,
    name: "Yonas Alemu",
    title: "Legal Counsel",
    specialization: "Real Estate",
    experience: "10+ years",
    image: "/avatars/avatar-1.png",
    link: "/team/yonas-alemu",
  },
];
