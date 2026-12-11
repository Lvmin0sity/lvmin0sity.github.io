"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { Star } from "./Star";

type NavLink = { id: string; label: string };

export default function Header({ name, links }: { name: string; links: NavLink[] }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const menuButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    const refresh = () => {
      const current = sections.filter((section) => section.getBoundingClientRect().top <= 150).at(-1);
      setActive(current?.id ?? "");
    };
    const observer = new IntersectionObserver(refresh, { rootMargin: "-15% 0px -65% 0px" });
    sections.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    header.current?.querySelector<HTMLAnchorElement>("#main-navigation a")?.focus();
    const dismiss = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    const outside = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 801px)");
    const closeOnResize = () => { if (desktop.matches) setOpen(false); };
    document.addEventListener("keydown", dismiss);
    document.addEventListener("pointerdown", outside);
    desktop.addEventListener("change", closeOnResize);
    return () => {
      document.removeEventListener("keydown", dismiss);
      document.removeEventListener("pointerdown", outside);
      desktop.removeEventListener("change", closeOnResize);
    };
  }, [open]);

  function toggleTheme() {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("lumi-theme", next); } catch { /* In-memory theme remains usable. */ }
  }

  function jumpToSection(id: string) {
    setOpen(false);
    const section = document.getElementById(id);
    section?.focus({ preventScroll: true });
  }

  return (
    <header ref={header} className="masthead" onBlur={(event) => {
      if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <div className="shell header-row">
        <a className="wordmark inline-flex items-center" href="#top" aria-label={name + ", back to top"} onClick={() => setOpen(false)}>
          <Star size={30} /><span>{name}</span>
        </a>
        <div className="header-actions">
          {links.length > 0 && <nav id="main-navigation" aria-label="Sections" className={'site-nav' + (open ? ' is-open' : '')}>
            {links.map(({ id, label }) => <a key={id} href={'#' + id} aria-current={active === id ? "location" : undefined} onClick={() => jumpToSection(id)}>{label}</a>)}
          </nav>}
          <button type="button" className="theme-button" onClick={toggleTheme}>
            <span className="show-on-light"><Moon aria-hidden="true" size={17} /><span className="sr-only">Switch to dark mode</span></span>
            <span className="show-on-dark"><Sun aria-hidden="true" size={17} /><span className="sr-only">Switch to light mode</span></span>
          </button>
          {links.length > 0 && <button ref={menuButton} type="button" className="menu-button" aria-controls="main-navigation" aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
            {open ? <X aria-hidden="true" size={21} /> : <Menu aria-hidden="true" size={21} />}
          </button>}
        </div>
      </div>
    </header>
  );
}
