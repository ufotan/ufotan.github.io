"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Monogram, ResumeLink } from "./brand";
import { profile } from "./profile";

const sections = [
  ["projects", "Projects"],
  ["experience", "Experience"],
  ["writing", "Writing"],
  ["shelf", "Books & movies"],
  ["contact", "Contact"],
];

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const targets = sections.map(([id]) => document.getElementById(id));
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const section = targets.findLast((el) => el && el.getBoundingClientRect().top <= window.innerHeight * .35);
      setActive(bottom ? "contact" : section?.id ?? "");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <header
      className={`site-header${scrolled || open ? " solid" : ""}`}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="frame nav-bar">
        <a href="#top" aria-label={`${profile.name}, back to top`} onClick={() => setOpen(false)}>
          <Monogram />
        </a>
        <button
          className="menu-toggle"
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls="navigation"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="navigation" aria-label="Main" className={open ? "open" : ""}>
          {sections.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={id === active ? "location" : undefined} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
        <ResumeLink />
      </div>
    </header>
  );
}
