import type { Review } from "@/db/schema";

export type ShelfItem = Omit<Review, "publishedAt" | "updatedAt">;

// Both the live site and the static export use these until the first published review.
export const starterReviews: ShelfItem[] = [
  {
    id: -1, kind: "book", title: "The Chip Age", creator: "Rakesh Kumar",
    finishedOn: "2026-12-28", rating: 4.5, coverUrl: "/shelf/the-chip-age.webp",
    thoughts: "I usually think about power consumption once a chip is running. Kumar got me wondering how much electricity and water it took to make the thing before it ever ran a line of code.",
  },
  {
    id: -2, kind: "movie", title: "Project Hail Mary", creator: "Phil Lord & Christopher Miller",
    finishedOn: "2026-12-24", rating: 5, coverUrl: "/shelf/project-hail-mary.webp",
    thoughts: "I could’ve watched Grace and Rocky figure out how to talk to each other for another hour. It’s hard to beat the look on Grace’s face when a sound finally means something.",
  },
  {
    id: -3, kind: "book", title: "The Edge of Space-Time", creator: "Chanda Prescod-Weinstein",
    finishedOn: "2026-12-15", rating: 4, coverUrl: "/shelf/the-edge-of-space-time.webp",
    thoughts: "I keep picturing the view from a galaxy near the edge of our observable universe. From there, we’d be the ones near the edge. I love how much work the word “observable” does.",
  },
  {
    id: -4, kind: "movie", title: "The Odyssey", creator: "Christopher Nolan",
    finishedOn: "2026-12-06", rating: 4, coverUrl: "/shelf/the-odyssey.webp",
    thoughts: "The shots of a tiny boat against all that water made the trip home feel impossibly long. I kept wanting to cut back to Ithaca and spend more time with Penelope.",
  },
  {
    id: -5, kind: "book", title: "The Infinity Machine", creator: "Sebastian Mallaby",
    finishedOn: "2026-11-29", rating: 4.5, coverUrl: "/shelf/the-infinity-machine.webp",
    thoughts: "I picked this up for the AlphaGo story. My favorite part was teenage Demis Hassabis programming the visitors in Theme Park. A few rules about hunger, money and patience can make a crowd feel surprisingly alive.",
  },
  {
    id: -6, kind: "movie", title: "GOAT", creator: "Tyree Dillihay & Adam Rosette",
    finishedOn: "2026-11-21", rating: 3.5, coverUrl: "/shelf/goat.webp",
    thoughts: "I could see the underdog story coming, but the games were a blast. I kept trying to work out how you’d defend a pick-and-roll when one of the players is a giraffe.",
  },
];
