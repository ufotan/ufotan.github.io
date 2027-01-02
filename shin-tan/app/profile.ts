import type { Site } from "./site-schema";
import site from "./site.json";

// Next handles the Pages base path for Link, but not for plain assets or images.
export function asset(path: string) {
  return path.startsWith("/") ? `${process.env.NEXT_PUBLIC_PAGES_BASE_PATH ?? ""}${path}` : path;
}

// The Pages build validates the JSON. Client components don't need the validator.
export const { projects, experience: positions } = site as Site;
export const profile = {
  ...site.profile,
  resume: asset("/Shin-Tan-Resume.pdf"),
  court: projects.find(project => project.kind === "court")?.url ?? "https://ufotan.github.io/CourtIQ/",
  futurePark: projects.find(project => project.kind === "park")?.url ?? "https://ufotan.github.io/futurepark/",
};
