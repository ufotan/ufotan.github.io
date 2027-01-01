import type { Review } from "@/db/schema";
import { validLink } from "./publication";

export type ShelfItem = Omit<Review, "publishedAt" | "updatedAt">;

export function validCoverUrl(url: string) {
  return !url || /^\/shelf\/[a-z0-9-]+\.webp$/.test(url) || validLink(url);
}
