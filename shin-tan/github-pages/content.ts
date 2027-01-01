import { z } from "zod";
import { courtArticle, validLink, writingByDate, type PublicArticle } from "../app/publication";
import { validCoverUrl } from "../app/shelf-data";
import snapshot from "./published.json";

// Fail the build on an incomplete snapshot instead of publishing a draft or bad link.
const publishedAt = z.number().int().positive();
const url = z.string().refine((value) => !value || validLink(value), "Expected an HTTPS URL");
const { posts, reviews } = z.object({
  posts: z.array(z.object({
    slug: z.string().max(96).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    title: z.string().min(1),
    body: z.string(),
    url,
    publishedAt,
  })),
  reviews: z.array(z.object({
    id: z.number().int().positive(),
    kind: z.enum(["book", "movie"]),
    title: z.string().min(1),
    creator: z.string(),
    finishedOn: z.string().date(),
    rating: z.number().min(.5).max(5).multipleOf(.5).nullable(),
    thoughts: z.string(),
    coverUrl: z.string().refine(validCoverUrl, "Expected an HTTPS URL or a local shelf cover"),
    publishedAt,
  })),
}).parse(snapshot);

export const writing = writingByDate(posts);
export const shelf = reviews;

// The project card and the writing index share the same interactive explainer.
export const articles = new Map<string, PublicArticle>([[courtArticle.slug, courtArticle]]);
for (const post of posts) {
  if (articles.has(post.slug)) throw new Error(`Duplicate article slug: ${post.slug}`);
  if (!post.url) articles.set(post.slug, post);
}
