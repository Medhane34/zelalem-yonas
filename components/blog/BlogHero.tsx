// components/blog/BlogHero.tsx
import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/lib/image";
import { formatDate } from "@/lib/blog/format";
import {
  CalendarIcon,
  ClockIcon,
  PencilSquareIcon,
} from "@heroicons/react/24/outline";

interface BlogHeroProps {
  post: {
    title: string;
    excerpt?: string;
    mainImage?: {
      asset?: { url: string; metadata?: { lqip?: string } };
      alt?: string;
    };
    publishedAt: string;
    updatedAt?: string;
    readingTime?: number;
    category?: { title?: string; slug?: { current?: string } };
    author?: {
      name?: string;
      avatar?: string;
      image?: { asset?: { url: string } };
    };
  };
}

export function BlogHero({ post }: BlogHeroProps) {
  const imgUrl = post.mainImage?.asset?.url
    ? urlFor(post.mainImage)
        .width(1920)
        .height(1080)
        .fit("crop")
        .auto("format")
        .url()
    : "/fallback-hero.jpg";

  const blurDataURL = post.mainImage?.asset?.metadata?.lqip;

  const authorAvatar = post.author?.avatar
    ? post.author.avatar
    : post.author?.image?.asset?.url
      ? urlFor(post.author.image).width(96).height(96).fit("crop").url()
      : null;

  const categoryTitle = post.category?.title?.trim();
  const published = formatDate(post.publishedAt);
  const updated = formatDate(post.updatedAt);
  const readingTime = post.readingTime ?? 1;

  return (
    <section className="relative h-[60vh] min-h-[520px] max-h-[760px] w-full overflow-hidden md:h-[54vh] md:min-h-[440px]">
      <Image
        src={imgUrl}
        alt={post.mainImage?.alt || post.title}
        fill
        className="object-cover"
        priority
        placeholder={blurDataURL ? "blur" : "empty"}
        blurDataURL={blurDataURL}
        sizes="100vw"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-black/25" />

      <div className="relative z-10 flex h-full flex-col">
        <nav
          aria-label="Breadcrumb"
          className="mx-auto w-full max-w-5xl px-6 pt-6 text-sm text-white/70"
        >
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="transition-colors hover:text-white">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/blog" className="transition-colors hover:text-white">
                Blog
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li
              aria-current="page"
              className="max-w-[14rem] truncate text-white/90 sm:max-w-sm"
            >
              {post.title}
            </li>
          </ol>
        </nav>

        <div className="mx-auto mt-auto w-full max-w-5xl px-6 pb-10 text-white">
          {categoryTitle && (
            <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white backdrop-blur-sm">
              {categoryTitle}
            </span>
          )}

          <h1 className="mt-4 text-3xl font-bold leading-tight drop-shadow-lg sm:text-4xl lg:text-5xl">
            {post.title}
          </h1>

          {post.excerpt && (
            <p className="mt-3 max-w-2xl line-clamp-3 text-base text-white/85 sm:text-lg">
              {post.excerpt}
            </p>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/75">
            {published && (
              <span className="inline-flex items-center gap-2">
                <CalendarIcon className="h-4 w-4" aria-hidden="true" />
                {published}
              </span>
            )}
            <span className="inline-flex items-center gap-2">
              <ClockIcon className="h-4 w-4" aria-hidden="true" />
              {readingTime} min read
            </span>
            {updated && (
              <span className="inline-flex items-center gap-2">
                <PencilSquareIcon className="h-4 w-4" aria-hidden="true" />
                Updated {updated}
              </span>
            )}
            {post.author?.name && (
              <span className="inline-flex items-center gap-2">
                {authorAvatar ? (
                  <Image
                    src={authorAvatar}
                    alt=""
                    width={40}
                    height={40}
                    className="h-8 w-8 rounded-full object-cover ring-2 ring-white/50"
                  />
                ) : null}
                {post.author.name}
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
