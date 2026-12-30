"use client";
import { useState, useRef, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight, Search, X, Menu, CornerDownLeft } from "lucide-react";
import { sections, profile, projects, projectPath } from "../data";
const commands = [
  ...sections.map((name) => ({
    name,
    url: "/#" + name.toLowerCase(),
    type: "Section",
  })),
  ...projects.map((p) => ({
    name: p.title,
    url: projectPath(p),
    type: "Project",
  })),
  { name: "View Resume", url: "/resume", type: "Profile" },
];
export function Mark() {
  return (
    <svg className="mark" viewBox="0 0 56 34" aria-hidden="true">
      <path
        fill="currentColor"
        d="M33 1H14L4 11l5 9h10l-4 6H3l-3 7h19l10-14-4-6H14l4-5h10zM21 33 42 1h6l8 32H36l4-7h6l-3-13-13 20z"
      />
    </svg>
  );
}
export function Header() {
  const path = usePathname();
  const [active, setActive] = useState("Home");
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const bar = useRef<HTMLElement>(null);
  const shortcut = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDialogElement>(null);
  const palette = useRef<HTMLDialogElement>(null);
  const matches = commands.filter((c) =>
    c.name.toLowerCase().includes(query.trim().toLowerCase()),
  );
  function openSearch() {
    menu.current?.close();
    setQuery("");
    setIndex(0);
    palette.current?.showModal();
    palette.current?.querySelector("input")?.focus();
  }
  useEffect(() => {
    if (shortcut.current) {
      shortcut.current.textContent = /Mac|iPhone|iPad/.test(navigator.platform)
        ? "⌘ K"
        : "Ctrl K";
    }
    const nodes = sections.map((s) => document.getElementById(s.toLowerCase()));
    function update() {
      const height = document.documentElement.scrollHeight - innerHeight;
      const ratio = height > 0 ? Math.min(1, Math.max(0, scrollY / height)) : 0;
      bar.current?.style.setProperty("--progress", String(ratio));
      bar.current?.classList.toggle("scrolled", scrollY > 25);
      const current = nodes.findLastIndex(
        (el) => el && el.getBoundingClientRect().top <= innerHeight * 0.36,
      );
      setActive(
        path === "/"
          ? ratio >= 0.998
            ? "Contact"
            : sections[Math.max(current, 0)]
          : path.startsWith("/projects/")
            ? "Projects"
            : "",
      );
    }
    function keys(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (palette.current?.open) palette.current.close();
        else openSearch();
      }
    }
    const resize = new ResizeObserver(update);
    resize.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("keydown", keys);
    update();
    return () => {
      resize.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("keydown", keys);
    };
  }, [path]);
  const sectionHref = (name: string) =>
    (path === "/" ? "" : "/") + "#" + name.toLowerCase();
  return (
    <>
      <header ref={bar} className="topbar">
        <div className="wrap flex items-center justify-between">
          <Link
            href={sectionHref("Home")}
            className="brand"
            aria-label="Shahzaib Ali home"
          >
            <Mark />
            <span>{profile.name}</span>
          </Link>
          <nav className="desktop-nav" aria-label="Main">
            {sections.slice(0, -1).map((s) => (
              <a
                key={s}
                aria-current={active === s ? "location" : undefined}
                href={sectionHref(s)}
              >
                {s}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3 sm:gap-5">
            <button
              className="search-trigger"
              aria-keyshortcuts="Control+k Meta+k"
              onClick={openSearch}
            >
              <Search size={18} />
              <span className="sr-only">Search portfolio</span>
              <kbd ref={shortcut}>Ctrl K</kbd>
            </button>
            <a
              className="pill contact-pill magnetic"
              href={sectionHref("Contact")}
              aria-current={active === "Contact" ? "location" : undefined}
            >
              Contact <ArrowUpRight size={17} />
            </a>
            <button
              className="menu-trigger"
              aria-label="Open navigation"
              onClick={() => menu.current?.showModal()}
            >
              <Menu />
            </button>
          </div>
        </div>
      </header>
      <dialog ref={menu} aria-label="Navigation" className="mobile-nav">
        <div className="flex justify-between items-center">
          <Mark />
          <button
            aria-label="Close navigation"
            onClick={() => menu.current?.close()}
          >
            <X />
          </button>
        </div>
        <nav>
          {sections.map((s, i) => (
            <a
              key={s}
              href={sectionHref(s)}
              style={{ animationDelay: i * 45 + "ms" }}
              onClick={() => menu.current?.close()}
            >
              <small>0{i + 1}</small>
              {s}
              <ArrowUpRight />
            </a>
          ))}
        </nav>
        <button onClick={openSearch}>
          <Search size={18} /> Search portfolio
        </button>
      </dialog>
      <dialog
        className="palette"
        aria-label="Search portfolio"
        ref={palette}
        onClick={(e) => {
          if (e.target === e.currentTarget) palette.current?.close();
        }}
      >
        <div
          onKeyDown={(e) => {
            if (!matches.length) return;
            if (e.key === "Enter" && e.target instanceof HTMLInputElement) {
              e.preventDefault();
              palette.current?.querySelectorAll("a")[index]?.click();
            }
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault();
              const next =
                (index + (e.key === "ArrowDown" ? 1 : -1) + matches.length) %
                matches.length;
              setIndex(next);
              palette.current?.querySelector("input")?.focus();
              palette.current
                ?.querySelectorAll("a")
                [next]?.scrollIntoView({ block: "nearest" });
            }
          }}
        >
          <div className="flex items-center gap-3 p-4">
            <Search size={20} />
            <input
              aria-label="Search sections and projects"
              role="combobox"
              aria-expanded="true"
              aria-controls="results"
              aria-activedescendant={
                matches.length ? "result" + index : undefined
              }
              placeholder="Search sections and projects"
              value={query}
              onChange={(e) => {
                setIndex(0);
                setQuery(e.target.value);
              }}
            />
            <button
              aria-label="Close search"
              onClick={() => palette.current?.close()}
            >
              <X size={20} />
            </button>
          </div>
          <div id="results" role="listbox" aria-label="Results">
            {matches.map(({ name, url, type }, i) => (
              <a
                key={url}
                id={"result" + i}
                role="option"
                aria-selected={index === i}
                href={url.startsWith("/#") && path === "/" ? url.slice(1) : url}
                onFocus={() => setIndex(i)}
                onClick={() => palette.current?.close()}
              >
                {name}
                <small>{type}</small>
                <CornerDownLeft size={14} />
              </a>
            ))}
          </div>
          {!matches.length && (
            <p role="status" className="p-5">
              No matches. Try “mobile” or “contact”.
            </p>
          )}
        </div>
      </dialog>
    </>
  );
}
