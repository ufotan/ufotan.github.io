import { ArrowRight, ArrowUp, ArrowUpRight, PencilLine } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { SocialLinks } from "./brand";
import { Matchup } from "./matchup";
import { MotionControl } from "./motion";
import { Navigation } from "./navigation";
import { ParkingDemo } from "./parking-demo";
import { asset, positions, profile, projects } from "./profile";
import { courtArticle, dateLabel, type WritingItem } from "./publication";
import { Shelf } from "./shelf";
import type { ShelfItem } from "./shelf-data";
import "./portfolio.css";

function Hero() {
  return (
    <section className="frame hero" id="top" aria-labelledby="name">
      <h1 id="name" style={{ "--name-length": Math.max(8, profile.name.length) } as CSSProperties}>{profile.name}</h1>
      <div className="landscape" aria-hidden="true">
        <span className="sun" />
        <picture>
          <source media="(max-width: 920px)" srcSet={asset("/matterhorn.webp")} width={784} height={524} />
          <Image src={asset("/matterhorn-wide.webp")} alt="" width={1200} height={630}
            unoptimized loading="eager" fetchPriority="high" />
        </picture>
      </div>
      <div className="intro">
        <p className="bio">{profile.bio}</p>
        <SocialLinks includeEmail />
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="frame section" aria-labelledby="projects-title">
      <div className="section-heading" data-reveal>
        <h2 id="projects-title">Selected projects</h2>
      </div>
      <div className="projects">
        {projects.map(({ title, url, kind, description }, index) => (
          <article className={kind === "park" ? "project future-park" : "project"} key={`${url}-${index}`} data-reveal>
            <header>
              <h3>
                <a href={url} target="_blank" rel="noopener">
                  {title} <ArrowUpRight size={22} aria-hidden="true" />
                </a>
              </h3>
              <p>{description}</p>
            </header>
            {kind === "park" && <ParkingDemo />}
            {kind === "court" && (
              <>
                <Matchup />
                <div className="project-links">
                  <Link className="text-link" href={`/writing/${courtArticle.slug}`} data-post={courtArticle.slug} prefetch={false}>
                    How scoring works <ArrowRight size={17} aria-hidden="true" />
                  </Link>
                  <a className="text-link" href={`${url}#backtest`} target="_blank" rel="noopener">
                    Model results <ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                </div>
              </>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="frame section" aria-labelledby="experience-title">
      <div className="section-heading" data-reveal>
        <h2 id="experience-title">Experience</h2>
        <a className="text-link" href={profile.resume} target="_blank" rel="noopener">
          Full résumé <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </div>
      <ol className="positions">
        {positions.map(({ company, role, period, story, tools }, index) => (
          <li key={`${company}-${index}`} data-reveal>
            <div>
              <h3>{company}</h3>
              <p className="role">{role}</p>
            </div>
            <p className="period">{period}</p>
            <div className="story">
              <p>{story}</p>
              {tools && <p className="tools">{tools}</p>}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Writing({ articles, canEdit }: { articles: WritingItem[]; canEdit: boolean }) {
  return (
    <section id="writing" className="frame section" aria-labelledby="writing-title">
      <div className="section-heading" data-reveal>
        <h2 id="writing-title">Writing</h2>
        {canEdit && (
          <Link href="/editor" prefetch={false} className="text-link">
            <PencilLine size={16} aria-hidden="true" /> Editor
          </Link>
        )}
      </div>
      <ul className="writing-list">
        {articles.map(({ title, slug, url, publishedAt }) => (
          <li key={slug} data-reveal>
            <Link
              href={url || `/writing/${slug}`}
              data-post={slug}
              prefetch={false}
              target={url ? "_blank" : undefined}
              rel={url ? "noopener noreferrer" : undefined}
            >
              {publishedAt !== null && (
                <time dateTime={new Date(publishedAt).toISOString()}>{dateLabel(publishedAt)}</time>
              )}
              <span className="writing-title">{title}</span>
              {url && <span className="source">{new URL(url).hostname}</span>}
              {url ? <ArrowUpRight aria-label="External post" /> : <ArrowRight aria-hidden="true" />}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Contact({ showPrivacy }: { showPrivacy: boolean }) {
  return (
    <footer id="contact" aria-labelledby="contact-title">
      <div className="frame">
        <div className="invitation" data-reveal>
          <div>
            <h2 id="contact-title">Get in touch</h2>
            <a href={`mailto:${profile.email}`} className="text-link">
              {profile.email} <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
          <SocialLinks />
        </div>
        <div className="colophon">
          <small>© {new Date().getFullYear()} {profile.name}</small>
          <a href={asset("/credits.txt")} target="_blank" rel="noopener">Image credits</a>
          {showPrivacy && <Link href="/privacy" prefetch={false}>Privacy</Link>}
          <MotionControl />
          <a className="text-link" href="#top">Back to top <ArrowUp size={15} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  );
}

type PortfolioProps = { articles: WritingItem[]; shelf: ShelfItem[]; canEdit?: boolean; showPrivacy?: boolean };

export function Portfolio({ articles, shelf, canEdit = false, showPrivacy = false }: PortfolioProps) {
  return (
    <>
      <a className="skip-link" href="#projects">Skip to projects</a>
      <Navigation />
      <main>
        <Hero />
        <Projects />
        <Experience />
        <Writing articles={articles} canEdit={canEdit} />
        <Shelf items={shelf}>
          {canEdit && (
            <Link href="/editor?tab=shelf" className="text-link" prefetch={false}>
              <PencilLine size={16} aria-hidden="true" /> Manage shelf
            </Link>
          )}
        </Shelf>
      </main>
      <Contact showPrivacy={showPrivacy} />
    </>
  );
}
