"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

const preference = "(prefers-reduced-motion: no-preference)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia(preference);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

export function MotionControl() {
  const prefersMotion = useSyncExternalStore(
    subscribe, () => window.matchMedia(preference).matches, () => false,
  );
  const [override, setOverride] = useState<boolean>();
  const enabled = override ?? prefersMotion;

  useEffect(() => {
    if (!enabled) return;
    const root = document.documentElement;
    root.dataset.motion = "on";
    // Never hide content before hydration or replay the entrance on the way up.
    const reveal = new IntersectionObserver((entries, observer) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("arrived");
        observer.unobserve(entry.target);
      }
    });
    document.querySelectorAll("[data-reveal]").forEach((el) => {
      if (el.getBoundingClientRect().top >= window.innerHeight) reveal.observe(el);
    });
    return () => {
      delete root.dataset.motion;
      reveal.disconnect();
      document.querySelectorAll("[data-reveal].arrived").forEach((el) => el.classList.remove("arrived"));
    };
  }, [enabled]);

  return (
    <button type="button" onClick={() => setOverride(!enabled)}>
      {enabled ? "Reduce motion" : "Enable motion"}
    </button>
  );
}
