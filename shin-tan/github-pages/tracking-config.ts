import { z } from "zod";

// This is Umami's public data-website-id, never a dashboard token or API key.
export const websiteId = process.env.UMAMI_WEBSITE_ID?.trim();
if (websiteId && !z.string().uuid().safeParse(websiteId).success) {
  throw new Error("UMAMI_WEBSITE_ID must be the public UUID from the Umami tracking code.");
}
