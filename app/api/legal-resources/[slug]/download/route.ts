// app/api/legal-resources/[slug]/download/route.ts
import { client } from '@/lib/sanity';
import { getLegalResourceDownload } from '@/lib/queries/legalResource';

// Fetched per request: the PDF is never downloaded at build time.
export const dynamic = 'force-dynamic';

const safeSlug = (value: string): string =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;

  const resource = await client.fetch<{ title?: string; pdfUrl?: string } | null>(
    getLegalResourceDownload,
    { slug },
  );

  if (!resource?.pdfUrl) {
    return new Response('Resource not found', { status: 404 });
  }

  const pdf = await fetch(resource.pdfUrl);

  if (!pdf.ok || !pdf.body) {
    return new Response('Resource unavailable', { status: 502 });
  }

  // The browser ignores `download` on cross-origin URLs, so the filename is set
  // here instead of relying on the Sanity CDN's own asset name.
  const filename = `zelalem-yonas-${safeSlug(slug) || 'legal-resource'}.pdf`;

  return new Response(pdf.body, {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="${filename}"`,
      'Cache-Control':
        'public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
