// app/team/[slug]/page.tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { client } from "@/lib/sanity";
import {
  getTeamDirectory,
  getTeamMember,
  type TeamDirectoryMember,
  type TeamMemberDetail,
} from "@/lib/queries/team";
import { TeamHero } from "@/components/team/TeamHero";
import { PersonalStorySection } from "@/components/team/PersonalStorySection";
import { PracticeAreasSection } from "@/components/team/PracticeAreasSection";
import { CredentialsSection } from "@/components/team/CredentialsSection";
import { AchievementsSection } from "@/components/team/AchievementsSection";
import { EducationSection } from "@/components/team/EducationSection";
import { TestimonialsSection } from "@/components/team/TestimonialsSection";
import { OtherAttorneysSection } from "@/components/team/OtherAttorneysSection";
import { HorizontalContactForm } from "@/components/forms/HorizontalContactForm";

type Props = {
  params: Promise<{ slug: string }>;
};

// Sanity failures should fall back to a 404 page, not a crash.
async function fetchMember(slug: string): Promise<TeamMemberDetail | null> {
  try {
    return await client.fetch<TeamMemberDetail>(getTeamMember(slug), { slug });
  } catch (error) {
    console.error("Failed to fetch team member from Sanity:", slug, error);
    return null;
  }
}

async function fetchRoster(): Promise<TeamDirectoryMember[]> {
  try {
    const members = await client.fetch<TeamDirectoryMember[]>(
      getTeamDirectory(),
    );
    return Array.isArray(members) ? members : [];
  } catch (error) {
    console.error("Failed to fetch the team directory from Sanity", error);
    return [];
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const member = await fetchMember(slug);

  if (!member) {
    return { title: "Attorney Not Found" };
  }

  const title =
    member.seoTitle ??
    `${member.name}${member.position ? ` — ${member.position}` : ""} | Zelalem & Yonas Law`;

  return {
    title,
    description: member.seoDescription ?? member.heroStatement ?? undefined,
    alternates: { canonical: `/team/${slug}` },
  };
}

export default async function TeamMemberPage({ params }: Props) {
  const { slug } = await params;
  const member = await fetchMember(slug);

  if (!member) {
    notFound();
  }

  const roster = await fetchRoster();
  const currentSlug = typeof member.slug === "string" ? member.slug : slug;

  // Only profiles with a slug can be linked, and never link back to this page.
  const otherAttorneys = roster
    .filter(
      (attorney) => attorney.slug && attorney.slug !== currentSlug,
    )
    .slice(0, 4);

  const hasAchievements = (member.achievements ?? []).length > 0;
  const hasEducation = (member.education ?? []).length > 0;

  return (
    <>
      <TeamHero member={member} />

      {member.personalStory && (
        <div id="story" className="scroll-mt-16">
          <PersonalStorySection
            story={member.personalStory}
            name={member.name}
          />
        </div>
      )}

      <div id="expertise" className="scroll-mt-16">
        <PracticeAreasSection practiceAreas={member.practiceAreas ?? []} />
      </div>

      <CredentialsSection
        barAdmissions={member.barAdmissions}
        publications={member.publications}
        community={member.community}
      />

      {hasAchievements && (
        <div id="achievements" className="scroll-mt-16">
          <AchievementsSection
            achievements={(member.achievements ?? []).map((text) => ({ text }))}
          />
        </div>
      )}

      {hasEducation && (
        <div id="education" className="scroll-mt-16">
          <EducationSection education={member.education ?? []} />
        </div>
      )}

      <TestimonialsSection
        testimonials={member.testimonials}
        clientResults={member.clientResults}
      />

      <OtherAttorneysSection members={otherAttorneys} />

      <div id="contact" className="scroll-mt-16">
        <HorizontalContactForm
          title={`Speak with ${member.name.split(" ")[0]}`}
          subtext="Send a short summary of your matter and the office will confirm the next available consultation."
          buttonText="Request consultation"
          pageType={`attorney:${currentSlug}`}
          formId={`attorney-${currentSlug}`}
        />
      </div>
    </>
  );
}
