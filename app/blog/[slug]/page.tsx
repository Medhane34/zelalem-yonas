// app/blog/[slug]/page.tsx
import { notFound } from 'next/navigation';
import { getPostBySlug } from '@/lib/queries/blog';
import { PortableTextRenderer } from '@/components/blog/PortableTextRenderer';
import { AuthorBio } from '@/components/blog/AuthorBio';
import { RelatedPosts } from '@/components/blog/RelatedPosts';
import { TableOfContents } from '@/components/blog/TableOfContents';
import { ConsultationCard } from '@/components/blog/ConsultationCard';
import { PracticeAreaCTA } from '@/components/blog/PracticeAreaCTA';
import { ShareBar } from '@/components/blog/ShareBar';
import { ArticleDisclaimer } from '@/components/blog/ArticleDisclaimer';
import { ArticleJsonLd } from '@/components/blog/ArticleJsonLd';
import { buildToc } from '@/lib/blog/toc';
import { getReadingTime } from '@/lib/blog/format';
import { findPracticeArea } from '@/config/practiceAreas';
import { siteConfig } from '@/config/site';
import { Metadata } from 'next';
import { BlogHero } from '@/components/blog/BlogHero';
import { Link } from '@/components/atoms';

interface Props {
  params: Promise<{ slug: string }>; // ← FIXED: Promise
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params; // ← FIXED: Await
  const post = await getPostBySlug(slug);

  if (!post) return { title: 'Post Not Found' };

  return {
    title: `${post.title || 'Untitled'} | Zelalem & Yonas Law Office`,
    description: post.excerpt || 'Read our latest legal insights.',
    alternates: {
      canonical: `/blog/${slug}`,
    },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.excerpt,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt || post.publishedAt,
      images: post.mainImage?.asset?.url ? [post.mainImage.asset.url] : undefined,
    },
  };
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params; // ← FIXED: Await
  const post = await getPostBySlug(slug);

  if (!post) notFound();

  // TOC + heading ids generated from the same source of truth
  const { toc, idByKey } = buildToc(post.body);

  const categories = post.categories ?? [];
  const categoryTitle = categories[0]?.title?.trim();
  const practiceArea = findPracticeArea(
    categories.length > 0 ? categories : post.category ? [post.category] : [],
  );

  const readingTime = getReadingTime(post.body);
  const authorName = post.author?.name;
  const baseUrl = siteConfig.url.replace(/\/+$/, '');
  const canonicalUrl = `${baseUrl}/blog/${slug}`;

  return (
    <>
      <ArticleJsonLd
        title={post.title}
        description={post.excerpt}
        imageUrl={post.mainImage?.asset?.url}
        publishedAt={post.publishedAt}
        updatedAt={post.updatedAt}
        authorName={authorName}
        url={canonicalUrl}
      />

      <BlogHero
        post={{
          title: post.title,
          excerpt: post.excerpt,
          mainImage: post.mainImage,
          publishedAt: post.publishedAt,
          updatedAt: post.updatedAt,
          readingTime,
          category: categories[0],
          author: post.author
            ? {
                name: post.author.name || 'Anonymous',
                avatar: post.author.image?.asset?.url || undefined,
              }
            : undefined,
        }}
      />

      <div className="container mx-auto px-6 py-10 pb-28 border-b border-gray-200 lg:pb-10">
        <div className="grid grid-cols-12 gap-8">
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-24">
              <TableOfContents toc={toc} />
            </div>
          </aside>

          <div className="col-span-12 lg:col-span-6">
            <article className="prose prose-lg dark:prose-invert max-w-none py-8">
              <PortableTextRenderer content={post.body} headingIds={idByKey} />
            </article>

            <div className="mt-8 text-sm">
              <Link
                href="/blog"
                className="text-brand-600 hover:underline flex items-center gap-1"
              >
                ← Back to Blog
              </Link>
            </div>

            {/* Mobile share (desktop share lives in the sticky sidebar) */}
            <div className="mt-10 lg:hidden">
              <ShareBar url={canonicalUrl} title={post.title} />
            </div>

            <AuthorBio author={post.author || null} />
          </div>

          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-24 space-y-6">
              <ConsultationCard
                practiceArea={practiceArea}
                categoryTitle={categoryTitle}
              />

              <section
                aria-label="Share this article"
                className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-slate-800/60"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-text-light/50 dark:text-text-dark/50">
                  Share
                </p>
                <ShareBar
                  url={canonicalUrl}
                  title={post.title}
                  className="mt-3"
                />
              </section>
            </div>
          </aside>
        </div>

        <RelatedPosts
          relatedPosts={post.relatedPosts || []}
          title={categoryTitle ? `More in ${categoryTitle}` : 'Related reading'}
        />

        <PracticeAreaCTA
          practiceArea={practiceArea}
          categoryTitle={categoryTitle}
        />

        <ArticleDisclaimer
          authorName={authorName}
          categoryTitle={categoryTitle}
        />

        {/* Mobile: sticky pill + bottom sheet with the same scrollspy */}
        <TableOfContents toc={toc} variant="mobile" />
      </div>
    </>
  );
}
