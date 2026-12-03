// app/team/[slug]/page.tsx
import { notFound } from 'next/navigation';
import { getTeamMember } from '@/lib/queries/team';
import { client } from '@/lib/sanity'; // ← Add client import
import { TeamHero } from '@/components/team/TeamHero';
import { PersonalStorySection } from '@/components/team/PersonalStorySection';
import { PracticeAreasSection } from '@/components/team/PracticeAreasSection';
import { AchievementsSection } from '@/components/team/AchievementsSection';
import { EducationSection } from '@/components/team/EducationSection';

export default async function TeamMemberPage(props: any) {
  const params = props?.params || {};
  // Execute the query with client.fetch
  const member = await client.fetch(getTeamMember(params.slug), { slug: params.slug });

  // Debug log (remove after)
  console.log('Fetched member:', member);

  if (!member) {
    console.error('Member not found for slug:', params.slug);
    notFound();
  }

  return <><TeamHero member={member} /><PersonalStorySection story={member.personalStory} name={member.name} />
  <PracticeAreasSection practiceAreas={member.practiceAreas || []} />
  <AchievementsSection achievements={member.achievements?.map((ach: any) => ({ text: ach })) || []} />
  <EducationSection education={member.education || []} />
  </>
  ;
}