import { groq } from 'next-sanity';
import { client } from '@/lib/sanity';

export interface Category {
  _id: string;
  title: string;
   slug: string; // ← REQUIRED
}

export interface Post {
  _id: string;
  title: string;
  slug?: { current?: string };
  excerpt?: string;
  publishedAt: string;
  /** Sanity system field, exposed as `updatedAt` in getPostBySlug. */
  updatedAt?: string;
  body: never[];
  readingTime?: number;
  relatedPosts?: Post[];
  mainImage?: {
    asset?: {
      url: string;
      metadata?: { lqip?: string };
    };
    alt?: string;
  };
  author?: {
    name?: string;
    bio?: any;
    avatar?: string;
    image?: {
      asset?: { url: string; metadata?: { lqip?: string } };
      alt?: string;
    };
  };
  /** Category references on the document (used to find related posts). */
  categoryIds?: string[];
  categories?: Array<{
    _id?: string;
    title?: string;
    slug?: { current?: string };
  }>;
  /** Legacy single pointer — the CMS stores `categories[]`, so prefer that. */
  category?: {
    title?: string;
    slug?: { current?: string };
  };
}
export const getPosts = async (limit = 3, skip = 0): Promise<Post[]> => {
  return client.fetch(
    groq`*[_type == "post" && publishedAt < now()] | order(publishedAt desc) [$skip...$skip + $limit] {
      _id,
      title,
      slug { current },
      excerpt,
      publishedAt,
      mainImage {
        asset-> { _id, url, metadata { lqip } },
        alt
      },
      author-> {
        name,
        image {
          asset-> { _id, url, metadata { lqip } }
        }
      },
      "categories": categories[]-> { title, slug { current } }
    }`,
    { limit, skip }
  );
};

// Card-sized projection used for related posts
const RELATED_POST_FIELDS = groq`
  _id, title, slug, excerpt, publishedAt,
  mainImage { asset-> { _id, url, metadata { lqip } }, alt },
  "categories": categories[]-> { _id, title, slug { current } },
  author-> { name, image { asset-> { url } } }
`;

// lib/queries/blog.ts (Update getPostBySlug)
export const getPostBySlug = async (slug: string): Promise<Post | null> => {
  try {
    const post = await client.fetch<Post | null>(
      groq`*[_type == "post" && slug.current == $slug][0] {
  _id, title, slug, publishedAt, body, excerpt,
  "updatedAt": _updatedAt,

  "categoryIds": categories[]._ref,
  "categories": categories[]-> { _id, title, slug { current } },

  author-> {
    name,
    bio,
    image {
      asset-> {
        _id,
        url,
        metadata { lqip }
      },
      alt
    }
  },

  mainImage {
    asset-> {
      _id,
      url,
      metadata { lqip }
    },
    alt
  }
}`,
      { slug }
    );

    if (!post) return null;

    // Related posts share at least one category with this post.
    const categoryIds = (post.categoryIds ?? []).filter(Boolean) as string[];
    let relatedPosts: Post[] = [];

    if (categoryIds.length > 0) {
      relatedPosts = await client.fetch<Post[]>(
        groq`*[
          _type == "post" &&
          publishedAt < now() &&
          !(_id == $id) &&
          count(categories[@._ref in $categoryIds]) > 0
        ] | order(publishedAt desc) [0...3] {
          ${RELATED_POST_FIELDS}
        }`,
        { id: post._id, categoryIds }
      );
    }

    // Top up with the newest posts so the section never renders a single lonely card.
    if (relatedPosts.length < 3) {
      const exclude = [post._id, ...relatedPosts.map((item) => item._id)];
      const fillers = await client.fetch<Post[]>(
        groq`*[
          _type == "post" &&
          publishedAt < now() &&
          !(_id in $exclude)
        ] | order(publishedAt desc) [0...$limit] {
          ${RELATED_POST_FIELDS}
        }`,
        { exclude, limit: 3 - relatedPosts.length }
      );
      relatedPosts = [...relatedPosts, ...fillers];
    }

    return { ...post, relatedPosts };
  } catch (error) {
    console.error('getPostBySlug error:', error);
    return null;
  }
};

// lib/queries/blog.ts
export const getPostsByCategory = async (categorySlug: string, limit = 3, skip = 0): Promise<Post[]> => {
  try {
    console.log('Fetching posts for slug:', categorySlug, 'skip:', skip);

    const result = await client.fetch(
      groq`*[
        _type == "post" && 
        defined(categories) && 
        $categorySlug in categories[]->slug.current &&
        publishedAt < now()
      ] | order(publishedAt desc) [$skip...$skip + $limit] {
        _id,
        title,
        slug { current },
        excerpt,
        publishedAt,
        mainImage {
          asset-> { _id, url, metadata { lqip } },
          alt
        },
        author-> {
          name,
          image {
            asset-> { _id, url, metadata { lqip } }
          }
        },
        "categories": categories[]-> { title, slug { current } }
      }`,
      { categorySlug, limit, skip }
    );

    console.log('Posts found:', result.length);
    return result;
  } catch (error) {
    console.error('getPostsByCategory error:', error);
    return [];
  }
};

// lib/queries/blog.ts

export const getCategories = async (): Promise<Category[]> => {
  try {
    const result = await client.fetch(
      groq`*[_type == "category" && defined(slug.current)] | order(title asc) {
        _id,
        title,
        "slug": slug.current
      }`
    );
    console.log('Categories loaded:', result);
    return result;
  } catch (error) {
    console.error('getCategories error:', error);
    return [];
  }
};

export const getLatestPosts = async (limit = 3) => {
  return client.fetch(
    groq`*[_type == "post" && publishedAt < now()] | order(publishedAt desc) [0...$limit] {
      _id,
      title,
      slug { current },
      excerpt,
      publishedAt,
      mainImage {
        asset-> { url },
        alt
      },
      "categories": categories[]-> { title }
    }`,
    { limit }
  );
};

export const getAuthors = async () => {
  return client.fetch(groq`*[_type == "author"] | order(name asc) { _id, name, slug, image }`);
};