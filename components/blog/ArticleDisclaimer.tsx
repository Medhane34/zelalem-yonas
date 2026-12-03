// components/blog/ArticleDisclaimer.tsx
interface ArticleDisclaimerProps {
  authorName?: string;
  categoryTitle?: string;
  /** What the page is: an article on the blog, or a guide in the resource library. */
  kind?: 'article' | 'guide';
}

export const ArticleDisclaimer = ({
  authorName,
  categoryTitle,
  kind = 'article',
}: ArticleDisclaimerProps) => {
  const year = new Date().getFullYear();
  // The blog keeps its exact wording; only resource pages say "guide".
  const subject = kind === 'guide' ? 'guide' : 'article';

  return (
    <section className="mt-10 rounded-xl border border-gray-200 bg-gray-50 p-5 text-xs leading-relaxed text-text-light/70 dark:border-white/10 dark:bg-white/5 dark:text-text-dark/70">
      <p>
        <strong className="font-semibold text-text-light dark:text-text-dark">
          General information only.
        </strong>{' '}
        This {subject} is provided for information purposes and does not constitute legal advice
        {categoryTitle ? ` on ${categoryTitle}` : ''}. Ethiopian law changes, and every matter
        depends on its facts — please speak to a lawyer before acting on anything here.
      </p>

      {authorName && (
        <p className="mt-2">
          Reviewed by {authorName}, Zelalem &amp; Yonas Law Office.
        </p>
      )}

      <p className="mt-2">
        © {year} Zelalem &amp; Yonas Law Office · Addis Ababa, Ethiopia
      </p>
    </section>
  );
};
