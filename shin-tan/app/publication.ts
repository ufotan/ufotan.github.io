import type { Post } from "@/db/schema";
import { profile } from "./profile";

export type WritingItem = Pick<Post, "slug" | "title" | "publishedAt" | "url">;
export type PublicArticle = WritingItem & Pick<Post, "body">;

// The interactive explainer has a permanent URL on the CourtIQ project card.
const articleDate = Date.parse("2026-12-16");
export const courtArticle: Post = {
  slug: "how-one-weight-changes-a-ranking",
  title: "How one weight changes an NBA ranking",
  publishedAt: articleDate,
  updatedAt: articleDate,
  url: "",
  body: `Imagine two guards. One scores 28 points and hands out four assists a night. The other scores 22 and dishes out nine. Which one would you rather have?

It's tempting to turn the question over to a leaderboard. But before a leaderboard can give an answer, someone has to decide what an assist is worth.

## A tiny experiment

Take a deliberately simple score. Give each point a weight of one, and multiply each assist by a weight you can change.

- At a weight of **one**, the first guard wins, 32 to 31.
- At a weight of **two**, the second guard wins, 40 to 36.

The players didn't change. The box scores didn't change. The entire result turned on one number.

## Find the tipping point

The first guard has a six-point lead. The second has five extra assists. Divide six by five and you get **1.2**. That's the exact weight at which the two players tie.

That number tells us something useful. If your preferred weight sits close to 1.2, a small change to your assumptions can flip the result. That's a good reason to look at the rest of the matchup before picking a winner.

## How CourtIQ handles different units

Points and assists are easy to add. What happens when I want to give shooting efficiency a vote? If I enter the same percentage as 0.60 instead of 60, a raw sum gives me a completely different answer.

In [CourtIQ](${profile.court}#compare), I first compare each stat to a fixed group of qualified players from that season. Tied players get the midpoint of their tied positions, and a lower turnover rate earns a higher percentile.

Take a player in the 80th percentile for scoring and the 60th for true shooting. If I use just those two stats and weight scoring three times as much as efficiency, his score is **(3 × 80 + 60) / 4 = 75**.

Those weights describe what I want in a player. Changing them doesn’t change the pregame forecast.

## Try it yourself

Move the assist weight below to see the two guards trade places. Then pick two real players in [CourtIQ](${profile.court}#compare) and try to describe the team that would make each choice. A team short on shooting and a team short on playmaking may have perfectly good reasons to disagree.`,
};

export function writingByDate(posts: WritingItem[]) {
  return [...posts, courtArticle].sort((a, b) => (b.publishedAt ?? 0) - (a.publishedAt ?? 0));
}

export function dateLabel(epoch: number) {
  return new Date(epoch).toLocaleDateString("en-US", {
    year: "numeric", month: "short", day: "numeric", timeZone: "UTC"
  });
}

export function minutes(body: string) {
  return Math.max(1, Math.ceil(body.trim().split(/\s+/).length / 220)) + " min read";
}

export function validLink(url: string) {
  try {
    const { protocol, username, password, hostname } = new URL(url);
    return /^https:\/\//i.test(url) && protocol === "https:" && !username && !password && hostname.includes(".");
  } catch { return false; }
}

export function slugFromTitle(title: string) {
  return title.normalize("NFKD").toLowerCase()
    .replace(/[\u0300-\u036f'’]/g, "")
    .replace(/[^a-z0-9]+/g, "-").slice(0, 96).replace(/^-|-$/g, "");
}
