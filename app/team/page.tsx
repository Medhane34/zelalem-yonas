// app/team/page.tsx
import type { Metadata } from "next";
import { client } from "@/lib/sanity";
import {
  getTeamDirectory,
  type TeamDirectoryMember,
} from "@/lib/queries/team";
import { teamDirectoryMembers } from "@/lib/team-directory";
import { TeamDirectoryHero } from "@/components/team/TeamDirectoryHero";
import { TeamDirectoryGrid } from "@/components/team/TeamDirectoryGrid";
import { HowWeWorkSection } from "@/components/team/HowWeWorkSection";
import { HorizontalContactForm } from "@/components/forms/HorizontalContactForm";

// Always render against current Sanity content so attorney edits show up.
export const revalidate = 0;

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the attorneys at Zelalem & Yonas Law Office in Addis Ababa. Read a profile to see each attorney's practice focus and book a consultation.",
  alternates: {
    canonical: "/team",
  },
};

// Fallback only if Sanity is unreachable: the same roster from the About
// page, so the directory never goes blank.
const fallbackMembers: TeamDirectoryMember[] = teamDirectoryMembers.map(
  (member) => ({
    _id: `fallback-${member.id}`,
    name: member.name,
    slug: member.link.replace("/team/", ""),
    position: member.title,
    photo: { asset: { url: member.image }, alt: `Portrait of ${member.name}` },
    practiceAreas: [{ area: member.specialization }],
  }),
);

async function fetchTeamDirectory(): Promise<TeamDirectoryMember[]> {
  try {
    // useCdn: false + no-store so newly edited members appear immediately.
    const freshClient = client.withConfig({ useCdn: false });
    const members = await freshClient.fetch<TeamDirectoryMember[]>(
      getTeamDirectory(),
      {},
      { cache: "no-store" },
    );
    if (Array.isArray(members) && members.length > 0) return members;
  } catch (error) {
    console.error("Failed to fetch the team directory from Sanity", error);
  }

  return fallbackMembers;
}

export default async function TeamPage() {
  const members = await fetchTeamDirectory();
  const linkableCount = members.filter((member) => member.slug).length;

  return (
    <>
      <TeamDirectoryHero memberCount={linkableCount} />

      <TeamDirectoryGrid members={members} />

      <HowWeWorkSection />

      <HorizontalContactForm
        title="Book a confidential consultation"
        subtext="Tell us briefly what happened and we will connect you with the attorney who handles that area of law."
        buttonText="Request consultation"
        pageType="team"
        formId="team-cta"
      />
    </>
  );
}
