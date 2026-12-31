import { ArrowUpRight } from "lucide-react";
import { profile } from "./profile";

export function Monogram() {
  return (
    <svg className="monogram" viewBox="6 10 54 44" fill="none" aria-hidden="true">
      <path
        d="M32 19C37 4 1 24 16 31S35 40 18 48S8 40 26 35M30 24Q40 20 55 19M46 16L34 48"
        stroke="currentColor" strokeWidth="2.9" strokeLinecap="round" strokeLinejoin="round"
      />
      <circle cx="49" cy="44" r="3.5" fill="var(--clay)" />
    </svg>
  );
}

export function ResumeLink() {
  return (
    <a className="pill resume" href={profile.resume} target="_blank" rel="noopener">
      Résumé <ArrowUpRight size={17} aria-hidden="true" />
    </a>
  );
}

export function SocialLinks({ includeEmail = false }: { includeEmail?: boolean }) {
  return (
    <div className="socials">
      {includeEmail && (
        <a className="text-link" href={`mailto:${profile.email}`}>
          Email me <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      )}
      <a className="text-link" href={profile.github} target="_blank" rel="noopener">
        GitHub <ArrowUpRight size={16} aria-hidden="true" />
      </a>
      <a className="text-link" href={profile.linkedin} target="_blank" rel="noopener">
        LinkedIn <ArrowUpRight size={16} aria-hidden="true" />
      </a>
    </div>
  );
}
