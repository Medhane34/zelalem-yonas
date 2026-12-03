import { createClient } from 'next-sanity';
import imageUrlBuilder from '@sanity/image-url';

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || process.env.SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || process.env.SANITY_DATASET;

if (!projectId) {
  // Make the failure explicit in build logs so it's obvious what to fix in Vercel.
  throw new Error(
    'Sanity project id is missing. Set NEXT_PUBLIC_SANITY_PROJECT_ID (or SANITY_PROJECT_ID) in your Vercel Environment Variables.'
  );
}

export const client = createClient({
  projectId,
  dataset: dataset || 'production',
  useCdn: true, // For faster reads
  apiVersion: '2021-06-07',
  // token: process.env.SANITY_API_TOKEN,  // Uncomment if needed
});

const builder = imageUrlBuilder(client);

export function urlFor(source: any) {
  // Guard: if caller passed a plain string (local public path or full URL),
  // return it directly. Sanity image builder expects a Sanity image object
  // or asset reference (e.g. { _ref: 'image-...' }) and will throw for
  // plain filenames like '/home hero.jpg'. This keeps components that pass
  // local paths working without errors.
  if (!source) return '';

  if (typeof source === 'string') {
    // Common cases: absolute URL (https://...), or Next.js public path (/images/..)
    if (source.startsWith('http') || source.startsWith('/')) return source;

    // If it's a raw Sanity asset ref string (rare), try to use it directly.
    // But avoid passing malformed refs like '/home hero.jpg'. Return as-is.
    return source;
  }

  try {
    return builder.image(source).width(800).url(); // Optimized for blog thumbs
  } catch (err) {
    // If Sanity builder fails (malformed asset), return empty string so
    // consumers can fallback gracefully instead of crashing the app.
    // Log to console during development for easier debugging.
    if (process.env.NODE_ENV !== 'production') {
      // eslint-disable-next-line no-console
      console.warn('urlFor: failed to build image URL for source:', source, err);
    }
    return '';
  }
}