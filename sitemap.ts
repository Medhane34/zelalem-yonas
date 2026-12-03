
// app/sitemap.ts
import { MetadataRoute } from 'next';
import { client } from '@/lib/sanity';
import { siteConfig } from '@/config/site';

const BASE_URL = siteConfig.url; // https://zaylawoffice.com.et

// Fetch dynamic URLs from Sanity
async function getDynamicUrls() {
  const [blogPosts, teamMembers, legalResources] = await Promise.all([
    client.fetch(`*[_type == "post" && defined(slug.current)]{ "slug": slug.current }`),
    client.fetch(`*[_type == "teamMember" && defined(slug.current)]{ "slug": slug.current }`),
    client.fetch(`*[_type == "legalResource" && defined(slug.current)]{ "slug": slug.current }`),
  ]);

  return {
    blog: blogPosts.map((p: any) => `/blog/${p.slug}`),
    team: teamMembers.map((t: any) => `/team/${t.slug}`),
    resources: legalResources.map((r: any) => `/legal-resources/${r.slug}`),
  };
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { blog, team, resources } = await getDynamicUrls();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: new Date(), changeFrequency: 'daily', priority: 1 },
    { url: `${BASE_URL}/about`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/contact`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/blog`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.9 },
    { url: `${BASE_URL}/team`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.7 },
    { url: `${BASE_URL}/legal-resources`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
  ];

interface DynamicRoute {
    url: string;
    lastModified: Date;
    changeFrequency: 'daily' | 'weekly' | 'monthly';
    priority: number;
}

const dynamicRoutes: DynamicRoute[] = [
    ...blog.map((url: string): DynamicRoute => ({
        url: `${BASE_URL}${url}`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: 0.7,
    })),
    ...team.map((url: string): DynamicRoute => ({
        url: `${BASE_URL}${url}`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.6,
    })),
    ...resources.map((url: string): DynamicRoute => ({
        url: `${BASE_URL}${url}`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.7,
    })),
];

  return [...staticRoutes, ...dynamicRoutes];
}