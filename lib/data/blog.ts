import { cache } from "react";
import { withDatabase } from "@/lib/db/with-database";
import BlogPost from "@/models/BlogPost";
import { STATIC_NEWS_POSTS } from "@/lib/content/news-posts";
import type { BlogPostDocument } from "@/types";

function serializePost(doc: BlogPostDocument): BlogPostDocument {
  return {
    slug: doc.slug,
    title: doc.title,
    excerpt: doc.excerpt,
    content: doc.content,
    coverImage: doc.coverImage,
    authorName: doc.authorName,
    publishedAt: doc.publishedAt ? new Date(doc.publishedAt) : undefined,
    tags: doc.tags ?? [],
    status: doc.status,
    seo: doc.seo,
  };
}

/** Merge code-managed posts with database posts (database wins on same slug). */
function mergeWithStaticPosts(posts: BlogPostDocument[]): BlogPostDocument[] {
  const slugs = new Set(posts.map((post) => post.slug));
  const extras = STATIC_NEWS_POSTS.filter(
    (post) => post.status === "published" && !slugs.has(post.slug),
  );

  return [...posts, ...extras].sort(
    (a, b) =>
      (b.publishedAt ? b.publishedAt.getTime() : 0) -
      (a.publishedAt ? a.publishedAt.getTime() : 0),
  );
}

export const getPublishedPosts = cache(
  async (limit?: number): Promise<BlogPostDocument[]> => {
    const dbPosts = await withDatabase(async () => {
      const posts = await BlogPost.find({ status: "published" })
        .sort({ publishedAt: -1, createdAt: -1 })
        .lean<BlogPostDocument[]>();
      return posts.map(serializePost);
    }, [] as BlogPostDocument[]);

    const merged = mergeWithStaticPosts(dbPosts);
    return limit ? merged.slice(0, limit) : merged;
  },
);

export const getPostBySlug = cache(
  async (slug: string): Promise<BlogPostDocument | null> => {
    const normalized = slug.trim().toLowerCase();
    const dbPost = await withDatabase(async () => {
      const post = await BlogPost.findOne({
        slug: normalized,
        status: "published",
      }).lean<BlogPostDocument>();

      return post ? serializePost(post) : null;
    }, null as BlogPostDocument | null);

    return (
      dbPost ??
      STATIC_NEWS_POSTS.find(
        (post) => post.slug === normalized && post.status === "published",
      ) ??
      null
    );
  },
);

export const getFeaturedPost = cache(
  async (): Promise<BlogPostDocument | null> => {
    const posts = await getPublishedPosts(1);
    return posts[0] ?? null;
  },
);
