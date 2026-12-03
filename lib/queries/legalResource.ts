// lib/queries/legalResource.ts
import { groq } from 'next-sanity';
import { client } from '@/lib/sanity';

/** Fields shared by the library grid and the resource page. */
const cardFields = groq`
  _id,
  title,
  "slug": slug.current,
  description,
  category,
  resourceType,
  featured,
  publishedAt,
  lastReviewedAt,
  pages,
  language,
  version,
  "pdfUrl": pdf.asset->url,
  "fileSize": pdf.asset->size,
  "thumbnail": thumbnail.asset->url,
  "reviewedBy": reviewedBy->{ name }
`;

/** Fields needed for the related-resource cards. */
const relatedFields = groq`
  _id,
  title,
  "slug": slug.current,
  category,
  resourceType,
  description,
  "fileSize": pdf.asset->size
`;

export const getAllLegalResources = groq`
  *[_type == "legalResource"] | order(publishedAt desc) {
    ${cardFields}
  }
`;

export const getLegalResourceBySlug = groq`
  *[_type == "legalResource" && slug.current == $slug][0] {
    ${cardFields},
    overview,
    keyTakeaways,
    "relatedResources": relatedResources[]->{
      ${relatedFields}
    }
  }
`;

const getSameCategoryResources = groq`
  *[_type == "legalResource" && slug.current != $slug && category == $category]
    | order(publishedAt desc) [0...4] {
      ${relatedFields}
    }
`;

const getLatestResources = groq`
  *[_type == "legalResource" && slug.current != $slug]
    | order(publishedAt desc) [0...4] {
      ${relatedFields}
    }
`;

export const getLegalResourceSlugs = groq`
  *[_type == "legalResource" && defined(slug.current)].slug.current
`;

export const getLegalResourceDownload = groq`
  *[_type == "legalResource" && slug.current == $slug][0] {
    title,
    "pdfUrl": pdf.asset->url
  }
`;

export interface LegalResourceAuthor {
  name?: string;
}

export interface LegalResourceSummary {
  _id: string;
  title: string;
  slug: string;
  description?: string;
  category?: string;
  resourceType?: string;
  featured?: boolean;
  publishedAt?: string;
  lastReviewedAt?: string;
  pages?: number;
  language?: string;
  version?: string;
  pdfUrl?: string;
  fileSize?: number;
  thumbnail?: string;
  reviewedBy?: LegalResourceAuthor | null;
}

export interface LegalResource extends LegalResourceSummary {
  overview?: any[];
  keyTakeaways?: string[];
  relatedResources?: LegalResourceSummary[];
}

const RELATED_LIMIT = 3;

/**
 * Related resources: manual picks first, then the same practice area, then the
 * latest guides — topped up in TypeScript so the page never shows a thin row.
 */
export const getRelatedLegalResources = async (
  resource: LegalResource,
  limit = RELATED_LIMIT,
): Promise<LegalResourceSummary[]> => {
  const picked: LegalResourceSummary[] = [];
  const seen = new Set<string>([resource._id]);

  const add = (items?: LegalResourceSummary[] | null) => {
    for (const item of items ?? []) {
      if (picked.length >= limit) return;
      if (!item?._id || seen.has(item._id)) continue;
      seen.add(item._id);
      picked.push(item);
    }
  };

  add(resource.relatedResources);

  if (picked.length < limit && resource.category) {
    add(
      await client.fetch<LegalResourceSummary[]>(getSameCategoryResources, {
        slug: resource.slug,
        category: resource.category,
      }),
    );
  }

  if (picked.length < limit) {
    add(
      await client.fetch<LegalResourceSummary[]>(getLatestResources, {
        slug: resource.slug,
      }),
    );
  }

  return picked;
};
