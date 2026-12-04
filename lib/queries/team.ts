// lib/queries/team.ts
import { groq } from 'next-sanity';

// One roster entry, as returned by getTeamDirectory / getTeamMember.
export interface TeamDirectoryMember {
  _id?: string;
  name: string;
  /** Projected as `slug.current`; kept nullable because Sanity may omit it. */
  slug?: string | null;
  position?: string | null;
  photo?: {
    asset?: { url?: string } | null;
    alt?: string | null;
  } | null;
  practiceAreas?: { area?: string | null }[] | null;
}

export interface TeamMemberDetail extends TeamDirectoryMember {
  heroStatement?: string | null;
  personalStory?: string | null;
  achievements?: string[] | null;
  clientResults?: { title?: string | null; outcome?: string | null }[] | null;
  testimonials?: {
    quote?: string | null;
    author?: string | null;
    role?: string | null;
  }[] | null;
  education?: {
    degree?: string | null;
    institution?: string | null;
    year?: string | null;
  }[] | null;
  barAdmissions?: (string | { name?: string | null; title?: string | null })[] | null;
  publications?: (string | { title?: string | null; name?: string | null })[] | null;
  community?: (string | { name?: string | null; title?: string | null })[] | null;
  seoTitle?: string | null;
  seoDescription?: string | null;
}

// components/team/TeamHero.tsx
export const getTeamMember = (slug: string) => groq`
  *[_type == "teamMember" && slug.current == $slug][0] {
    _id,
    name,
    slug { current },  // ← FIXED: string
    position,
    photo { asset-> { url, metadata { lqip } }, alt },
    heroStatement,
    personalStory,
    practiceAreas[] { area, result },
    achievements[],
    clientResults[] { title, outcome },
    testimonials[] { quote, author, role },
    education[] { degree, institution, year },
    barAdmissions[],
    publications[],
    community[],
    seoTitle,
    seoDescription
  }
`;

export const getTeamSlugs = () => groq`
  *[_type == "teamMember"] { slug { current } }
`;

// Roster for the /team index and the "other attorneys" strip on a profile.
// No full bios here: the index only needs the card fields.
export const getTeamDirectory = () => groq`
  *[_type == "teamMember" && defined(slug.current)] | order(_createdAt asc) {
    _id,
    name,
    "slug": slug.current,
    position,
    photo { asset-> { url }, alt },
    practiceAreas[] { area }
  }
`;
