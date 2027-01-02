import { z } from "zod";
import { courtArticle, validLink } from "./publication";
import { validCoverUrl } from "./shelf-data";

const text = (max: number) => z.string().trim().min(1, "Fill in all required fields.").max(max);
const link = text(2048).refine(validLink, "Enter a full HTTPS link.");
export const siteSchema = z.object({
  profile: z.object({
    name: text(32), headline: text(90), bio: text(520), description: text(300),
    email: text(254).email(), linkedin: link, github: link,
  }).strict(),
  projects: z.array(z.object({
    kind: z.enum(["court", "park", "link"]),
    title: text(100), url: link, description: text(600),
  }).strict()).min(1).max(30).refine(
    projects => ["court", "park"].every(kind => projects.filter(p => p.kind === kind).length <= 1),
    "Choose each interactive demo only once.",
  ),
  experience: z.array(z.object({
    company: text(100), role: text(120), period: text(80), story: text(1000), tools: z.string().trim().max(250),
  }).strict()).min(1).max(40),
}).strict();
export type Site = z.infer<typeof siteSchema>;

// Only these public fields cross the boundary between the editor and Pages.
const publishedAt = z.number().int().positive();
export const publicationSchema = z.object({
  posts: z.array(z.object({
    slug: z.string().max(96).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).refine(slug => slug !== courtArticle.slug),
    title: text(180),
    body: z.string().max(100_000),
    url: z.string().max(2048).refine(value => !value || validLink(value)),
    publishedAt,
  }).strict().refine(post => Boolean(post.body.trim()) !== Boolean(post.url))),
  reviews: z.array(z.object({
    id: z.number().int().positive(),
    kind: z.enum(["book", "movie"]),
    title: text(180),
    creator: z.string().max(160),
    finishedOn: z.string().date(),
    rating: z.number().min(.5).max(5).multipleOf(.5).nullable(),
    thoughts: z.string().max(5000),
    coverUrl: z.string().max(2048).refine(validCoverUrl),
    publishedAt,
  }).strict()),
}).strict().refine(({ posts, reviews }) =>
  new Set(posts.map(p => p.slug)).size === posts.length && new Set(reviews.map(r => r.id)).size === reviews.length,
"Duplicate post slug or review ID.");
