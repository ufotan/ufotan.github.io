"use client";

import { ArrowLeft, ArrowRight, BookOpen, ChevronDown, Clapperboard, Star } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { track } from "./analytics";
import { asset } from "./profile";
import { dateLabel } from "./publication";
import type { ShelfItem } from "./shelf-data";
import "./shelf.css";

const filters = [
  { kind: "all", label: "All" },
  { kind: "book", label: "Books" },
  { kind: "movie", label: "Movies" },
] as const;

type Filter = (typeof filters)[number]["kind"];

export function Stars({ rating }: { rating: number }) {
  const stars = [1, 2, 3, 4, 5].map((i) => <Star key={i} fill="currentColor" strokeWidth={1.2} />);
  return (
    <span className="stars" aria-hidden="true">
      <span>{stars}</span>
      <span style={{ clipPath: `inset(0 ${100 - rating * 20}% 0 0)` }}>{stars}</span>
    </span>
  );
}

function Cover({ item }: { item: ShelfItem }) {
  const [failed, setFailed] = useState("");
  const { title, kind, coverUrl } = item;
  const Icon = kind === "book" ? BookOpen : Clapperboard;
  return (
    <span className={`cover ${kind}`} aria-hidden="true">
      {coverUrl && coverUrl !== failed ? (
        <Image src={asset(coverUrl)} alt="" unoptimized width={400} height={600} draggable={false}
          referrerPolicy="no-referrer" onError={() => setFailed(coverUrl)} />
      ) : (
        <span className="cover-type"><Icon /><span>{title || "Untitled"}</span></span>
      )}
    </span>
  );
}

function ReviewText({ item }: { item: ShelfItem }) {
  const [expanded, setExpanded] = useState(false);
  const { title, kind, creator, rating, finishedOn, thoughts } = item;
  const isBook = kind === "book";
  const long = thoughts.length > 320;
  return (
    <div className="review-copy">
      <p className="review-stamp">
        {isBook ? "Read" : "Watched"} <time dateTime={finishedOn}>{dateLabel(Date.parse(finishedOn))}</time>
      </p>
      <h3>{title || "Untitled"}</h3>
      {creator && <p className="creator">{isBook ? "By" : "Directed by"} {creator}</p>}
      {rating !== null && (
        <p className="review-score">
          <Stars rating={rating} />
          <span>{rating.toFixed(1)} <span className="out-of">/ 5</span></span>
        </p>
      )}
      {thoughts && <p className="thoughts">{long && !expanded ? `${thoughts.slice(0, 317).trimEnd()}…` : thoughts}</p>}
      {long && (
        <button type="button" className="text-link" aria-expanded={expanded} onClick={() => {
          if (!expanded) track("Review expanded", { kind, title });
          setExpanded(!expanded);
        }}>
          {expanded ? "Show less" : "Read full review"}
        </button>
      )}
    </div>
  );
}

function ShelfViewer({ items }: { items: ShelfItem[] }) {
  const [position, setPosition] = useState(0);
  const start = useRef<{ x: number; y: number } | null>(null);
  const count = items.length;
  const index = position % count;
  const current = items[index];
  const next = (index + 1) % count;
  const previous = (index + count - 1) % count;

  function selectReview(i: number, method: string) {
    if (i === index) return;
    const { kind, title } = items[i];
    track("Review selected", { kind, title, method });
    setPosition(i);
  }

  return (
    <div className="shelf-viewer" onKeyDown={(event) => {
      if (event.key === "ArrowLeft") selectReview(previous, "keyboard");
      if (event.key === "ArrowRight") selectReview(next, "keyboard");
    }}>
      <div
        className="cover-stack"
        data-count={count}
        onTouchStart={({ touches }) => {
          start.current = touches.length === 1 ? { x: touches[0].clientX, y: touches[0].clientY } : null;
        }}
        onTouchCancel={() => { start.current = null; }}
        onTouchEnd={({ changedTouches }) => {
          if (!start.current) return;
          const dx = changedTouches[0].clientX - start.current.x;
          const dy = changedTouches[0].clientY - start.current.y;
          if (Math.abs(dx) > Math.max(45, Math.abs(dy))) selectReview(dx < 0 ? next : previous, "swipe");
          start.current = null;
        }}
      >
        {items.map((item, i) => {
          const side = i === index ? "front" : i === next ? "right" : i === previous ? "left" : null;
          if (!side) return null;
          return (
            <button
              key={item.id} type="button" className={`cover-slot ${side}`}
              tabIndex={-1} aria-label={`Show ${item.title}`} aria-current={i === index}
              disabled={i === index}
              onClick={() => selectReview(i, "cover")}
            >
              <Cover item={item} />
            </button>
          );
        })}
      </div>
      <div className="review-panel">
        <div aria-live="polite" aria-atomic="true">
          <ReviewText key={current.id} item={current} />
        </div>
        {count > 1 && (
          <div className="shelf-controls">
            <button type="button" aria-label="Previous review" onClick={() => selectReview(previous, "previous")}><ArrowLeft size={19} /></button>
            <label className="review-picker">
              <span aria-hidden="true">{index + 1} <span className="out-of">/ {count}</span></span>
              <ChevronDown size={15} aria-hidden="true" />
              <select
                aria-label="Jump to a review"
                value={index}
                onKeyDown={(event) => event.stopPropagation()}
                onChange={(event) => selectReview(Number(event.currentTarget.value), "picker")}
              >
                {items.map((item, i) => <option key={item.id} value={i}>{item.title}</option>)}
              </select>
            </label>
            <button type="button" aria-label="Next review" onClick={() => selectReview(next, "next")}><ArrowRight size={19} /></button>
          </div>
        )}
      </div>
    </div>
  );
}

export function ReviewPreview({ item }: { item: ShelfItem }) {
  return <ShelfViewer items={[item]} />;
}

export function Shelf({ items, children }: { items: ShelfItem[]; children?: React.ReactNode }) {
  const [filter, setFilter] = useState<Filter>("all");
  const shown = filter === "all" ? items : items.filter((item) => item.kind === filter);
  return (
    <section className="frame section" id="shelf" aria-labelledby="shelf-title">
      <div className="section-heading shelf-heading" data-reveal>
        <div>
          <h2 id="shelf-title">Books &amp; movies</h2>
          {children}
        </div>
        <div className="shelf-filters" role="group" aria-label="Filter recent reviews">
          {filters.map(({ kind, label }) => (
            <button key={kind} type="button" aria-pressed={filter === kind} onClick={() => {
              if (kind !== filter) track("Shelf filter", { kind });
              setFilter(kind);
            }}>
              {label}
            </button>
          ))}
        </div>
      </div>
      <div data-reveal>
        {shown.length ? (
          <ShelfViewer key={filter} items={shown} />
        ) : (
          <p role="status" className="empty-shelf">No {filter === "all" ? "reviews" : `${filter}s`} yet.</p>
        )}
      </div>
    </section>
  );
}
