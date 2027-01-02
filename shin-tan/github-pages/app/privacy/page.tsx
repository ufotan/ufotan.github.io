import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Monogram } from "../../../app/brand";
import { profile } from "../../../app/profile";
import { AnalyticsChoice } from "../../analytics";
import { websiteId } from "../../tracking-config";

export const metadata = { title: "Visitor privacy" };

export default function PrivacyPage() {
  return (
    <>
      <header className="frame subnav">
        <Link href="/" aria-label={`${profile.name}, home`}><Monogram /></Link>
        <Link className="text-link" href="/"><ArrowLeft size={17} /> Back home</Link>
      </header>
      <main className="frame message">
        <h1>Visitor privacy</h1>
        {websiteId ? (
          <>
            <p>
              I use <a className="text-link" href="https://docs.umami.is/docs/sessions">Umami Cloud</a> to
              see which pages people visit and which links, projects and reviews they use.
              Umami uses browser and network information to estimate visits, device type
              and approximate location without tracking cookies.
            </p>
            <p>
              I can see referral sites and activity grouped by visit, not your name or
              email address. I exclude search parameters and URL fragments and don’t
              record your screen or keystrokes.
            </p>
            <p>
              I respect Do Not Track and Global Privacy Control. You can also opt out
              here. That choice is stored locally in this browser.
            </p>
            <AnalyticsChoice origin={process.env.PAGES_ORIGIN!} />
          </>
        ) : (
          <p>Visitor analytics are currently off on this site.</p>
        )}
      </main>
    </>
  );
}
