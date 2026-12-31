import type { Review } from "@/db/schema";

export type ShelfItem = Omit<Review, "publishedAt" | "updatedAt">;

// Both the live site and the static export use these until the first published review.
export const starterReviews: ShelfItem[] = [
  {
    id: -1, kind: "book", title: "The Great Gatsby", creator: "F. Scott Fitzgerald",
    finishedOn: "2026-12-12", rating: 4.5, coverUrl: "/shelf/gatsby.webp",
    thoughts: "The moment I keep coming back to is Gatsby nearly knocking over the clock. For all the parties and the big speeches, it’s that one awkward gesture that gives him away.",
  },
  {
    id: -2, kind: "movie", title: "The General", creator: "Buster Keaton & Clyde Bruckman",
    finishedOn: "2026-12-05", rating: 5, coverUrl: "/shelf/the-general.webp",
    thoughts: "I started watching for the train chase and ended up rewinding the little gags. Keaton gives you just enough time to see the next problem before it hits him.",
  },
  {
    id: -3, kind: "book", title: "The War of the Worlds", creator: "H. G. Wells",
    finishedOn: "2026-11-28", rating: 4, coverUrl: "/shelf/war-of-the-worlds.webp",
    thoughts: "The scariest bits are the ordinary ones. People still catch trains, read the paper and assume someone else has a plan while the world is changing down the road.",
  },
  {
    id: -4, kind: "movie", title: "The Lost World", creator: "Harry O. Hoyt",
    finishedOn: "2026-11-20", rating: 3.5, coverUrl: "/shelf/the-lost-world.webp",
    thoughts: "It takes a while to reach the plateau. Once the dinosaurs arrive, the tiny shifts in posture make the stop-motion models feel wonderfully heavy.",
  },
];
