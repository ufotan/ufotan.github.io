import { ArrowRight, ArrowUp, ArrowUpRight, PencilLine } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { SocialLinks } from "./brand";
import { Matchup } from "./matchup";
import { MotionControl } from "./motion";
import { Navigation } from "./navigation";
import { ParkingDemo } from "./parking-demo";
import { asset, positions, profile } from "./profile";
import { courtArticle, dateLabel, type WritingItem } from "./publication";
import { Shelf } from "./shelf";
import type { ShelfItem } from "./shelf-data";
import "./portfolio.css";

function Hero() {
  return (
    <section className="frame hero" id="top" aria-labelledby="name">
      <h1 id="name">Shin Tan</h1>
      <div className="landscape" aria-hidden="true">
        <span className="sun" />
        <picture>
          <source media="(max-width: 920px)" srcSet={asset("/matterhorn.webp")} width={784} height={524} />
          <Image src={asset("/matterhorn-wide.webp")} alt="" width={1200} height={630}
            unoptimized loading="eager" fetchPriority="high" />
        </picture>
      </div>
      <div className="intro">
        <p className="bio">
          I’m a software engineering intern at Altera and a computer science and
          physics student at UBC. I’m passionate about technology, especially
          how a few lines of code can become a circuit.
        </p>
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
        <article className="project" data-reveal>
          <header>
            <h3>
              <a href={profile.court} target="_blank" rel="noopener">
                CourtIQ <ArrowUpRight size={22} aria-hidden="true" />
              </a>
            </h3>
            <p>Compare NBA players, replay shots and explore pregame forecasts. Try changing the value of an assist below.</p>
          </header>
          <Matchup />
          <div className="project-links">
            <Link className="text-link" href={`/writing/${courtArticle.slug}`} data-post={courtArticle.slug} prefetch={false}>
              How scoring works <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <a className="text-link" href={`${profile.court}#backtest`} target="_blank" rel="noopener">
              Model results <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </article>
        <article className="project future-park" data-reveal>
          <header>
            <h3>
              <a href={profile.futurePark} target="_blank" rel="noopener">
                FuturePark <ArrowUpRight size={22} aria-hidden="true" />
              </a>
            </h3>
            <p>Compare parking options in Vancouver or count cars in a photo on your device. Try a simulated scan below.</p>
          </header>
          <ParkingDemo />
        </article>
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
        {positions.map(({ company, role, period, story, tools }) => (
          <li key={company} data-reveal>
            <div>
              <h3>{company}</h3>
              <p className="role">{role}</p>
            </div>
            <p className="period">{period}</p>
            <div className="story">
              <p>{story}</p>
              <p className="tools">{tools}</p>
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
          <small>© {new Date().getFullYear()} Shin Tan</small>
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
