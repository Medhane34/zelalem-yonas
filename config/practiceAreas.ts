// config/practiceAreas.ts
// Maps a blog category (e.g. "Family Law ") to the matching practice-area page.
// Keep titles in sync with `components/navbar.tsx`.

export interface PracticeArea {
  title: string;
  href: string;
  description: string;
}

export const practiceAreas: PracticeArea[] = [
  {
    title: 'Criminal Law',
    href: '/services/criminal-law',
    description: 'Comprehensive criminal defense services for clients accused of offenses under Ethiopian law.',
  },
  {
    title: 'Construction Law',
    href: '/services/construction-law',
    description: 'Legal support for construction contracts, disputes, and compliance in Ethiopia.',
  },
  {
    title: 'Litigation & Arbitration',
    href: '/services/litigation-arbitration',
    description: 'Expert litigation and arbitration services for business and individual disputes.',
  },
  {
    title: 'Labour Law',
    href: '/services/labour-law',
    description: 'Comprehensive labour law services for employers and employees in Ethiopia.',
  },
  {
    title: 'Investment Law',
    href: '/services/investment-law',
    description: 'Legal support for foreign direct investment and joint ventures in Ethiopia.',
  },
  {
    title: 'Property Taxes',
    href: '/services/property-taxes',
    description: 'Expert property tax appeals and optimization for Ethiopian property owners.',
  },
  {
    title: 'Family Law',
    href: '/services/family-law',
    description: 'Sensitive family law services including divorce, custody, and adoption in Ethiopia.',
  },
  {
    title: 'Succession Case',
    href: '/services/succession-case',
    description: 'Expert handling of inheritance disputes and succession planning in Ethiopia.',
  },
];

const normalize = (value?: string): string => value?.trim().toLowerCase() ?? '';

/**
 * Finds the practice area matching the first recognizable category.
 * Category titles in Sanity may carry trailing spaces ("Family Law "), hence trim().
 */
export const findPracticeArea = (
  categories?: Array<{ title?: string } | null | undefined>,
): PracticeArea | undefined => {
  for (const category of categories ?? []) {
    const name = normalize(category?.title);
    if (!name) continue;

    const exact = practiceAreas.find((area) => normalize(area.title) === name);
    if (exact) return exact;

    const partial = practiceAreas.find(
      (area) =>
        name.includes(normalize(area.title)) ||
        normalize(area.title).includes(name),
    );
    if (partial) return partial;
  }

  return undefined;
};
