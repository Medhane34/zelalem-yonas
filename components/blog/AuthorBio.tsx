// components/blog/AuthorBio.tsx
import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/lib/image";
import { PortableTextRenderer } from "@/components/blog/PortableTextRenderer";

export function AuthorBio({ author }: { author?: any }) {
  if (!author?.name) return null;

  const avatarUrl = author?.image?.asset?.url
    ? urlFor(author.image).width(128).height(128).fit("crop").url()
    : author?.avatar || null;

  return (
    <section
      aria-label={`About ${author.name}`}
      className="mt-12 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-slate-800/60 md:p-8"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-text-light/50 dark:text-text-dark/50">
        About the author
      </p>

      <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-start">
        {avatarUrl && (
          <Image
            src={avatarUrl}
            alt={author.name}
            width={64}
            height={64}
            className="h-16 w-16 shrink-0 rounded-full object-cover ring-2 ring-brand-200 dark:ring-brand-700"
          />
        )}

        <div className="min-w-0">
          <p className="font-semibold text-text-light dark:text-text-dark">
            {author.name}
          </p>

          {author.bio && (
            <div className="mt-1 text-sm leading-relaxed text-text-light/70 dark:text-text-dark/70">
              <PortableTextRenderer content={author.bio} />
            </div>
          )}

          <Link
            href="/team"
            className="mt-3 inline-flex text-sm font-semibold text-brand-600 hover:underline dark:text-brand-400"
          >
            Meet our team →
          </Link>
        </div>
      </div>
    </section>
  );
}
