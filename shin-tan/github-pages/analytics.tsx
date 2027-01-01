"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { installReporter, track } from "../app/analytics";
import { profile } from "../app/profile";

declare global {
  interface Window {
    umami?: { track: (payload: Record<string, unknown>) => Promise<void> };
  }
}

const optOut = "portfolio.analytics.disabled";

function preference(origin: string) {
  if (location.origin !== origin || location.protocol !== "https:") return "preview";
  if (["1", "yes"].includes(navigator.doNotTrack ?? "") || ("globalPrivacyControl" in navigator && navigator.globalPrivacyControl)) {
    return "browser";
  }
  try {
    return localStorage.getItem(optOut) ? "off" : "on";
  } catch {
    return "unavailable";
  }
}

function subscribe(update: () => void) {
  window.addEventListener("storage", update);
  window.addEventListener("analytics-preference", update);
  return () => {
    window.removeEventListener("storage", update);
    window.removeEventListener("analytics-preference", update);
  };
}

function usePreference(origin: string) {
  return useSyncExternalStore(subscribe, () => preference(origin), () => "pending");
}

export function AnalyticsChoice({ origin }: { origin: string }) {
  const setting = usePreference(origin);
  const [error, setError] = useState(false);
  if (setting === "pending") return null;
  if (setting === "preview") return <p>Analytics are off in this preview.</p>;
  if (setting === "browser") return <p>Analytics are off because of your browser’s privacy settings.</p>;
  if (setting === "unavailable") return <p>Analytics are off because browser storage is unavailable.</p>;
  const enabled = setting === "on";
  return (
    <>
      <p role="status">Analytics are {enabled ? "on" : "off"} in this browser.</p>
      <button type="button" className="pill" onClick={() => {
        try {
          if (enabled) localStorage.setItem(optOut, "1");
          else localStorage.removeItem(optOut);
          setError(false);
          window.dispatchEvent(new Event("analytics-preference"));
        } catch {
          setError(true);
        }
      }}>
        Turn analytics {enabled ? "off" : "on"}
      </button>
      {error && <p role="alert">This browser couldn’t save your choice.</p>}
    </>
  );
}

function referralSite() {
  if (!document.referrer) return "";
  try {
    const url = new URL(document.referrer);
    return url.origin === location.origin || !/^https?:$/.test(url.protocol) ? "" : url.origin;
  } catch {
    return "";
  }
}

const courtViews = new Map([
  ["#backtest", "Model results"], ["#compare", "Comparison"],
  ["#replay/last", "Shot replay"], ["#league", "League map"],
]);

// Use known destinations and labels, never the clicked text or raw URL.
// A passive listener also leaves Next navigation and new-tab clicks untouched.
function linkClick(event: MouseEvent) {
  if (event.button > 1 || !(event.target instanceof Element)) return;
  const link = event.target.closest("a");
  if (!link) return;
  const { href, protocol, pathname, hash, hostname } = link;
  const source = link.closest("section[id], footer[id]")?.id ||
    (link.closest(".site-header") ? "navigation" : "article");
  if (protocol === "mailto:") track("Email click", { source });
  else if (pathname === profile.resume) track("Resume click", { source });
  else if (href.startsWith(profile.court)) track("CourtIQ click", { source, view: courtViews.get(hash) ?? "Home" });
  else if (href.startsWith(profile.futurePark)) track("FuturePark click", { source });
  else if (hostname === "github.com") track("GitHub click", { source });
  else if (href === profile.linkedin) track("LinkedIn click", { source });
  else if (link.dataset.post) track("Article click", { slug: link.dataset.post, source });
  else if (link.closest("nav") && /^#(projects|experience|writing|shelf|contact)$/.test(hash)) {
    track("Section click", { section: hash.slice(1) });
  }
}

type Props = { websiteId: string; origin: string; paths: string[] };

export function Analytics({ websiteId, origin, paths }: Props) {
  const pathname = usePathname();
  const setting = usePreference(origin);
  const [ready, setReady] = useState(false);
  const previous = useRef("");
  const path = pathname.replace(/\/+$/, "") || "/";
  const enabled = setting === "on" && paths.includes(path);

  useEffect(() => {
    if (!enabled || !ready || !window.umami) return;
    // Only public route paths are reported. Hash navigation and query string
    // changes do not count as visits, and external referral paths stay private.
    const page = {
      website: websiteId, hostname: location.hostname, url: path, title: document.title,
      referrer: previous.current || referralSite(),
    };
    async function send(name?: string, data?: Record<string, string>) {
      try {
        await window.umami?.track({ ...page, name, data });
      } catch {
        // Tracking must not interfere with the portfolio if the service is blocked.
      }
    }
    if (previous.current !== path) {
      previous.current = path;
      void send();
    }
    const removeReporter = installReporter(send);
    document.addEventListener("click", linkClick, { capture: true, passive: true });
    document.addEventListener("auxclick", linkClick, { capture: true, passive: true });
    return () => {
      removeReporter();
      document.removeEventListener("click", linkClick, true);
      document.removeEventListener("auxclick", linkClick, true);
    };
  }, [enabled, ready, path, websiteId]);

  if (!enabled) return null;
  return (
    <Script
      src="https://cloud.umami.is/script.js"
      strategy="afterInteractive"
      data-website-id={websiteId}
      data-domains={new URL(origin).hostname}
      data-auto-track="false"
      data-do-not-track="true"
      data-exclude-search="true"
      data-exclude-hash="true"
      referrerPolicy="no-referrer"
      onReady={() => setReady(true)}
    />
  );
}
