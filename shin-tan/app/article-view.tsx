import { ArrowUpRight } from "lucide-react";
import Markdown from "react-markdown";
import type { Post } from "@/db/schema";
import { profile } from "./profile";
import { dateLabel, minutes, validLink } from "./publication";
import "./article.css";

type ArticleProps = {
  post: Pick<Post, "title" | "body" | "url" | "publishedAt">;
  preview?: boolean;
  children?: React.ReactNode;
};

export function ArticleView({ post, preview, children }: ArticleProps) {
  const { title, body, url, publishedAt } = post;
  return (
    <article className="article">
      <header>
        <p className="eyebrow">{preview ? "Preview" : "Writing"}</p>
        <h1>{title || "Untitled"}</h1>
        <div className="byline">
          <span>{profile.name}</span>
          {publishedAt && <time dateTime={new Date(publishedAt).toISOString()}>{dateLabel(publishedAt)}</time>}
          {!url && <span>{minutes(body)}</span>}
        </div>
      </header>
      {url && validLink(url) ? (
        <a className="text-link" href={url} target="_blank" rel="noopener noreferrer">
          Read on {new URL(url).hostname} <ArrowUpRight size={18} />
        </a>
      ) : (
        <div className="prose">
          <Markdown skipHtml components={{ h1: "h2" }}>{body}</Markdown>
        </div>
      )}
      {children}
    </article>
  );
}
