"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { profile } from "@/content/site";
import Logo from "../Logo";
import CopyEmail from "../CopyEmail";
import ThemeToggle from "../ThemeToggle";

export type Chapter = { id: string; label: string; blurb: string; node: ReactNode };

const LOCK_MS = 950;

export default function Deck({ chapters }: { chapters: Chapter[] }) {
  const [active, setActive] = useState(0);
  const [dir, setDir] = useState<"next" | "prev" | null>(null);
  const [sweepKey, setSweepKey] = useState(0);
  const [dashOpen, setDashOpen] = useState(false);
  const [instant, setInstant] = useState(false);
  const lock = useRef(0);
  const panels = useRef<(HTMLElement | null)[]>([]);
  const activeRef = useRef(0);
  const router = useRouter();

  const go = useCallback(
    (to: number, opts: { force?: boolean; focus?: boolean; instant?: boolean } = {}) => {
      const target = Math.max(0, Math.min(chapters.length - 1, to));
      const now = Date.now();
      if (target === activeRef.current) return;
      if (!opts.force && now < lock.current) return;
      lock.current = now + (opts.instant ? 0 : LOCK_MS);
      if (opts.instant) {
        setInstant(true);
        window.requestAnimationFrame(() => window.requestAnimationFrame(() => setInstant(false)));
      } else {
        setDir(target > activeRef.current ? "next" : "prev");
        setSweepKey((k) => k + 1);
      }
      activeRef.current = target;
      setActive(target);
      const id = chapters[target].id;
      const url = target === 0 ? window.location.pathname : `#${id}`;
      window.history.replaceState(null, "", url);
      if (opts.focus !== false) {
        window.setTimeout(() => panels.current[target]?.focus({ preventScroll: true }), 50);
      }
    },
    [chapters],
  );

  // Initial chapter from the URL hash, and follow hash links (e.g. /#projects, #contact).
  useEffect(() => {
    const fromHash = (instant = false) => {
      const id = window.location.hash.replace("#", "");
      const i = chapters.findIndex((c) => c.id === id);
      if (i >= 0) go(i, { force: true, focus: false, instant });
    };
    fromHash(true);
    const onHash = () => fromHash(false);
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [chapters, go]);

  // Background drift follows the chapter.
  useEffect(() => {
    document.documentElement.style.setProperty("--chap", String(active));
    return () => {
      document.documentElement.style.removeProperty("--chap");
    };
  }, [active]);

  // Lock page scroll while the deck is mounted.
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  // Scrolling, swiping and arrow keys only scroll the current chapter's content.
  // Chapters change only on a click: the dock, the Navigate panel, or a "Next" button.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      if (e.key === "Escape") setDashOpen(false);
      else if (e.key === "n" || e.key === "N") setDashOpen((o) => !o);
    };
    const onMove = (e: PointerEvent) => {
      const el = (e.target as HTMLElement)?.closest?.(".spot") as HTMLElement | null;
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  // A new chapter always starts at its top.
  useEffect(() => {
    const el = panels.current[active];
    if (el) el.scrollTop = 0;
  }, [active]);

  const isLast = active === chapters.length - 1;

  return (
    <>
      {/* Top bar */}
      <header className="fixed inset-x-0 top-0 z-30">
        <div className="mx-auto flex h-[72px] w-full max-w-[1240px] items-center gap-4 px-5 md:px-10">
          <button type="button" onClick={() => go(0)} className="group flex items-center gap-3" aria-label="Shreya Sinha, first chapter">
            <Logo />
            <span className="display hidden text-[18px] tracking-tight transition-colors group-hover:text-accent-strong sm:inline">
              Shreya Sinha
            </span>
          </button>
          <p className="ml-auto hidden text-[14px] text-grey md:block" aria-hidden>
            <span className="tabular-nums text-accent-strong">{String(active + 1).padStart(2, "0")}</span>
            <span className="mx-1.5">/</span>
            <span className="tabular-nums">{String(chapters.length).padStart(2, "0")}</span>
            <span className="ml-3 text-ink">{chapters[active].label}</span>
          </p>
          <ThemeToggle className="ml-auto md:ml-4" />
          <button
            type="button"
            onClick={() => setDashOpen(true)}
            className="glass inline-flex h-11 items-center gap-2 rounded-full px-4 text-[15px] font-semibold transition-colors hover:border-accent/60"
            aria-haspopup="dialog"
            aria-expanded={dashOpen}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden className="text-accent-strong">
              <rect x="1" y="1" width="6" height="6" rx="1.5" fill="currentColor" />
              <rect x="9" y="1" width="6" height="6" rx="1.5" fill="currentColor" opacity=".6" />
              <rect x="1" y="9" width="6" height="6" rx="1.5" fill="currentColor" opacity=".6" />
              <rect x="9" y="9" width="6" height="6" rx="1.5" fill="currentColor" />
            </svg>
            Navigate
          </button>
          <a
            href={profile.resume}
            className="bg-gradient-accent hidden h-11 items-center rounded-full px-5 text-[15px] font-semibold text-on-accent shadow-[0_8px_30px_-8px_rgba(90,170,255,0.7)] transition-transform hover:-translate-y-0.5 md:inline-flex"
          >
            Résumé
          </a>
        </div>
      </header>

      {/* Chapters */}
      <main
        id="main"
        className={`deck ${instant ? "instant" : ""}`}
        onScroll={(e) => {
          // The deck itself never scrolls; only chapters do.
          if (e.currentTarget.scrollTop !== 0) e.currentTarget.scrollTop = 0;
        }}
      >
        {chapters.map((c, i) => (
          <section
            key={c.id}
            id={`chapter-${c.id}`}
            ref={(el) => {
              panels.current[i] = el;
            }}
            tabIndex={-1}
            aria-label={c.label}
            aria-hidden={i !== active}
            inert={i !== active}
            data-state={i === active ? "active" : i < active ? "past" : "future"}
            className="chapter outline-none"
          >
            <div className="relative mx-auto flex min-h-full w-full max-w-[1240px] flex-col justify-center px-5 md:px-10">
              {c.node}
              {i < chapters.length - 1 ? (
                <button
                  type="button"
                  onClick={() => go(i + 1)}
                  className="rise group mt-10 inline-flex items-center gap-3 self-start text-[15px] text-grey hover:text-ink"
                  style={{ ["--d" as string]: 9 }}
                >
                  <span className="grid size-10 place-items-center rounded-full border border-line transition-colors group-hover:border-accent group-hover:bg-accent/15">
                    <span className="transition-transform group-hover:translate-y-0.5" aria-hidden>
                      ↓
                    </span>
                  </span>
                  Next: <span className="font-semibold text-ink">{chapters[i + 1].label}</span>
                </button>
              ) : null}
            </div>
          </section>
        ))}
      </main>

      <div key={sweepKey} className={`sweep ${dir === "next" ? "go-next" : dir === "prev" ? "go-prev" : ""}`} aria-hidden />

      <p className="sr-only" aria-live="polite">
        {`${chapters[active].label}, chapter ${active + 1} of ${chapters.length}`}
      </p>

      {/* Dock */}
      <nav aria-label="Chapters" className="fixed inset-x-0 bottom-4 z-30 flex justify-center px-4 md:bottom-6">
        <div className="flex items-center gap-1 rounded-full border border-line bg-surface p-1.5 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)]">
          <button
            type="button"
            onClick={() => go(active - 1)}
            disabled={active === 0}
            className="grid size-10 place-items-center rounded-full text-grey transition-colors hover:bg-tint-strong hover:text-ink disabled:opacity-30"
            aria-label="Previous chapter"
          >
            ↑
          </button>
          <ol className="flex items-center gap-1">
            {chapters.map((c, i) => (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => go(i)}
                  aria-current={i === active ? "step" : undefined}
                  className={`relative flex h-10 items-center rounded-full px-2.5 text-[14px] font-semibold transition-all md:px-3.5 ${
                    i === active ? "bg-gradient-accent text-on-accent" : "text-grey hover:bg-tint-strong hover:text-ink"
                  }`}
                >
                  <span className={`md:hidden ${i === active ? "" : "sr-only"}`}>{c.label}</span>
                  {i !== active ? <span className="size-2 rounded-full bg-current md:hidden" aria-hidden /> : null}
                  <span className="hidden md:inline">{c.label}</span>
                </button>
              </li>
            ))}
          </ol>
          <button
            type="button"
            onClick={() => (isLast ? router.push("/projects") : go(active + 1))}
            className="grid size-10 place-items-center rounded-full text-grey transition-colors hover:bg-tint-strong hover:text-ink"
            aria-label={isLast ? "Go to more projects" : "Next chapter"}
          >
            {isLast ? "→" : "↓"}
          </button>
        </div>
      </nav>

      {/* Progress line */}
      <div className="fixed left-0 top-0 z-40 h-[3px] w-full bg-tint" aria-hidden>
        <div
          className="bg-gradient-accent h-full transition-[width] duration-700"
          style={{ width: `${((active + 1) / chapters.length) * 100}%` }}
        />
      </div>

      {dashOpen ? (
        <Dashboard
          chapters={chapters}
          active={active}
          onPick={(i) => {
            setDashOpen(false);
            go(i, { force: true });
          }}
          onClose={() => setDashOpen(false)}
        />
      ) : null}
    </>
  );
}

function Dashboard({
  chapters,
  active,
  onPick,
  onClose,
}: {
  chapters: Chapter[];
  active: number;
  onPick: (i: number) => void;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    closeRef.current?.focus();
  }, []);
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Navigate"
      className="fixed inset-0 z-50 overflow-y-auto bg-bg/80 backdrop-blur-xl"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="pop-in mx-auto w-full max-w-[1100px] px-5 py-8 md:px-10 md:py-14">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="label">Navigate</p>
            <h2 className="display mt-1 text-[30px] md:text-[44px]">
              Jump to <span className="text-gradient">anywhere</span>
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="glass grid size-12 shrink-0 place-items-center rounded-full text-[20px] hover:border-accent/60"
            aria-label="Close navigation"
          >
            ×
          </button>
        </div>

        <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {chapters.map((c, i) => (
            <li key={c.id}>
              <button
                type="button"
                onClick={() => onPick(i)}
                className={`glass spot group flex h-full w-full flex-col rounded-2xl p-5 text-left transition-colors hover:border-accent/60 ${
                  i === active ? "border-accent/70" : ""
                }`}
              >
                <span className="flex items-center justify-between">
                  <span className="display text-[34px] tabular-nums text-gradient">{String(i + 1).padStart(2, "0")}</span>
                  {i === active ? (
                    <span className="rounded-full bg-accent/20 px-2.5 py-0.5 text-[12.5px] font-semibold text-accent-strong">You are here</span>
                  ) : (
                    <span className="text-grey transition-transform group-hover:translate-x-1" aria-hidden>
                      →
                    </span>
                  )}
                </span>
                <span className="display mt-3 text-[21px]">{c.label}</span>
                <span className="mt-1 text-[14.5px] leading-snug text-grey">{c.blurb}</span>
              </button>
            </li>
          ))}
        </ol>

        <div className="mt-6 grid gap-3 md:grid-cols-2">
          <div className="glass rounded-2xl p-5">
            <p className="label">Case studies</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {[
                ["SubSense", "/work/subsense"],
                ["PM Prep Quest", "/work/pm-prep-quest"],
                ["Vibeshelf", "/work/vibeshelf"],
                ["Banking access control", "/work/npst-access-control"],
                ["More projects", "/projects"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="inline-flex h-10 items-center rounded-full border border-line px-4 text-[14.5px] font-semibold hover:border-accent hover:text-accent-strong">
                    {label} →
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="glass rounded-2xl p-5">
            <p className="label">Quick actions</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <a href={profile.resume} className="bg-gradient-accent inline-flex h-10 items-center rounded-full px-4 text-[14.5px] font-semibold text-on-accent">
                Résumé (PDF)
              </a>
              <CopyEmail
                email={profile.email}
                className="inline-flex h-10 cursor-pointer items-center rounded-full border border-line px-4 text-[14.5px] font-semibold hover:border-accent"
              />
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center rounded-full border border-line px-4 text-[14.5px] font-semibold hover:border-accent">
                LinkedIn ↗
              </a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center rounded-full border border-line px-4 text-[14.5px] font-semibold hover:border-accent">
                GitHub ↗
              </a>
            </div>
          </div>
        </div>
        <p className="label mt-6 hidden md:block">
          Tip: press <kbd className="rounded border border-line px-1.5">N</kbd> to open this from anywhere, or use the bar at the bottom.
        </p>
      </div>
    </div>
  );
}
