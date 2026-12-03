// components/blog/RelatedPosts.tsx
import Link from "next/link";
import type { Post } from "@/lib/queries/blog";
import { PostCard } from "./PostCard";

interface RelatedPostsProps {
  relatedPosts: Post[];
  title?: string;
}

export const RelatedPosts = ({ relatedPosts, title = "Related reading" }: RelatedPostsProps) => {
  if (!relatedPosts?.length) return null;

  return (
    <section aria-labelledby="related-posts-heading" className="mt-16">
      <div className="flex flex-wrap items-end justify-between gap-3 border-t border-gray-200 pt-8 dark:border-white/10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-text-light/50 dark:text-text-dark/50">
            Keep reading
          </p>
          <h2
            id="related-posts-heading"
            className="mt-1 text-2xl font-bold text-text-light dark:text-text-dark"
          >
            {title}
          </h2>
        </div>
        <Link
          href="/blog"
          className="text-sm font-semibold text-brand-600 hover:underline dark:text-brand-400"
        >
          All articles →
        </Link>
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {relatedPosts.slice(0, 3).map((post) => (
          <PostCard key={post._id} post={post} />
        ))}
      </div>
    </section>
  );
};
