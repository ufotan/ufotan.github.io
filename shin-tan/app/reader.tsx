import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArticleView } from "./article-view";
import { Monogram } from "./brand";
import { Matchup } from "./matchup";
import { profile } from "./profile";
import { courtArticle, type PublicArticle } from "./publication";

export function articleMetadata(post: PublicArticle): Metadata {
  return {
    title: post.title,
    description: post.body.split("\n")[0].slice(0, 160) || `${post.title} by ${profile.name}`,
    openGraph: { title: post.title, type: "article" },
    robots: post.slug === courtArticle.slug ? { index: false } : undefined,
  };
}

export function Reader({ post, showPrivacy = false }: { post: PublicArticle; showPrivacy?: boolean }) {
  return (
    <>
      <header className="frame subnav">
        <Link href="/" aria-label={`${profile.name}, home`}><Monogram /></Link>
        <Link href="/#writing" className="text-link"><ArrowLeft size={17} /> All writing</Link>
      </header>
      <main className="reader frame">
        <ArticleView post={post}>
          {post.slug === courtArticle.slug && <Matchup />}
        </ArticleView>
        <Link href="/#writing" className="text-link"><ArrowLeft size={17} /> Back to writing</Link>
        {showPrivacy && <Link href="/privacy" className="text-link reader-privacy" prefetch={false}>Privacy</Link>}
      </main>
    </>
  );
}
