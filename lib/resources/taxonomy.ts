// lib/resources/taxonomy.ts
// Display labels for the raw values stored in Sanity.
// `category` keeps its original stored values ("civil", "family", …) so existing
// documents keep working; the label layer lives here instead of in the database.
import type { IconName } from '@/components/atoms/Icon';
import { findPracticeArea } from '@/config/practiceAreas';

const CATEGORY_LABELS: Record<string, string> = {
  civil: 'Civil Law',
  business: 'Business Law',
  family: 'Family Law',
  criminal: 'Criminal Law',
  investment: 'Investment Law',
};

const RESOURCE_TYPE_META: Record<string, { label: string; icon: IconName }> = {
  guide: { label: 'Guide', icon: 'BookOpenIcon' },
  template: { label: 'Template', icon: 'DocumentDuplicateIcon' },
  checklist: { label: 'Checklist', icon: 'ClipboardDocumentCheckIcon' },
  'client-alert': { label: 'Client alert', icon: 'BellAlertIcon' },
  form: { label: 'Form', icon: 'DocumentTextIcon' },
};

const titleCase = (value: string): string =>
  value
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\b\w/g, (char) => char.toUpperCase());

/** "business" → "Business Law". */
export const getCategoryLabel = (value?: string | null): string | undefined => {
  if (!value) return undefined;
  const key = value.trim().toLowerCase();
  if (!key) return undefined;
  return CATEGORY_LABELS[key] ?? titleCase(key);
};

/** The /services/... page for a resource category, when one exists. */
export const getPracticeAreaForCategory = (value?: string | null) => {
  const label = getCategoryLabel(value);
  return label ? findPracticeArea([{ title: label }]) : undefined;
};

export const getResourceTypeMeta = (
  value?: string | null,
): { label: string; icon: IconName } | undefined => {
  if (!value) return undefined;
  const key = value.trim().toLowerCase();
  if (!key) return undefined;
  return RESOURCE_TYPE_META[key] ?? { label: titleCase(key), icon: 'DocumentTextIcon' };
};

/**
 * Same-origin download endpoint. It sets Content-Disposition with a branded
 * filename, which a cross-origin Sanity CDN URL cannot do.
 */
export const downloadPath = (slug: string): string =>
  `/api/legal-resources/${encodeURIComponent(slug)}/download`;
