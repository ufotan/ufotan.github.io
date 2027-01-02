import { courtArticle, writingByDate, type PublicArticle } from "../app/publication";
import { publicationSchema, siteSchema } from "../app/site-schema";
import site from "../app/site.json";
import snapshot from "./published.json";

// Fail the build on an incomplete snapshot instead of publishing a draft or bad link.
siteSchema.parse(site);
const { posts, reviews } = publicationSchema.parse(snapshot);

export const writing = writingByDate(posts);
export const shelf = reviews;

// The project card and the writing index share the same interactive explainer.
export const articles = new Map<string, PublicArticle>([[courtArticle.slug, courtArticle]]);
for (const post of posts) {
  if (articles.has(post.slug)) throw new Error(`Duplicate article slug: ${post.slug}`);
  if (!post.url) articles.set(post.slug, post);
}
