"use client";

import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ThemeToggle } from "./theme-toggle";
import { SoundToggle } from "./sound-toggle";
import { SectionLink } from "./section-link";

const destinations = ["Home", "Work", "About", "Contact"] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const home = pathname === "/";
  const [current, setCurrent] = useState("Home");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-nav]"));
    function onScroll() {
      setScrolled(window.scrollY > 28);
      const atEnd =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3;
      const section = sections
        .filter((item) => item.getBoundingClientRect().top <= window.innerHeight * 0.4)
        .at(-1);
      setCurrent(atEnd ? "Contact" : (section?.dataset.nav ?? "Home"));
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    document.querySelector<HTMLAnchorElement>("#primary a")?.focus({ preventScroll: true });
    function dismiss(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    window.addEventListener("keydown", dismiss);
    return () => window.removeEventListener("keydown", dismiss);
  }, [open]);

  return (
    <header
      className="site-header"
      data-solid={!home || scrolled || open}
      data-open={open}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <div className="wrap header-inner">
        <SectionLink
          className="logo"
          section="Home"
          aria-label="Kyle Vasulka home"
          onClick={() => setOpen(false)}
        >
          <svg viewBox="0 0 19 9" fill="currentColor" aria-hidden="true">
            <path d="M0 0h2v3h1V2h1V1h1V0h2v2H6v1H5v1H4v1h1v1h1v1h1v2H5V8H4V7H3V6H2v3H0zM8 0h2v5h1v2h1V5h1V0h2v6h-1v2h-1v1h-3V8H9V6H8z" />
            <path className="logo-point" d="M17 7h2v2h-2z" />
          </svg>
        </SectionLink>
        <nav id="primary" aria-label="Primary">
          {destinations.map((label) => (
            <SectionLink
              key={label}
              section={label}
              aria-current={(home ? current : "Work") === label ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </SectionLink>
          ))}
        </nav>
        <div className="utilities">
          <SoundToggle key={pathname === "/manga" ? "library" : "portfolio"} />
          <ThemeToggle />
          <button
            className="menu-toggle icon-button"
            type="button"
            ref={toggle}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="primary"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
