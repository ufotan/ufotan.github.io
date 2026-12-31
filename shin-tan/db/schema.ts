import { integer, real, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const posts = sqliteTable("posts", {
  slug: text("slug").primaryKey(),
  title: text("title").notNull(),
  body: text("body").notNull().default(""),
  url: text("url").notNull().default(""),
  publishedAt: integer("published_at"),
  updatedAt: integer("updated_at").notNull(),
});

export type Post = typeof posts.$inferSelect;

export const reviews = sqliteTable("reviews", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  kind: text("kind", { enum: ["book", "movie"] }).notNull(),
  title: text("title").notNull(),
  creator: text("creator").notNull().default(""),
  // A local calendar date (YYYY-MM-DD), independent of the publication time.
  finishedOn: text("finished_on").notNull(),
  rating: real("rating"),
  thoughts: text("thoughts").notNull().default(""),
  coverUrl: text("cover_url").notNull().default(""),
  publishedAt: integer("published_at"),
  updatedAt: integer("updated_at").notNull(),
});

export type Review = typeof reviews.$inferSelect;
