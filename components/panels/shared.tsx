import type { CSSProperties, ReactNode } from "react";

/** Stagger index for the rise-in animation inside a chapter. */
export const d = (n: number) => ({ ["--d" as string]: n }) as CSSProperties;

export function ChapterHead({ kicker, title, intro }: { kicker: string; title: ReactNode; intro?: ReactNode }) {
  return (
    <div>
      <p className="rise label flex items-center gap-3" style={d(0)}>
        <span className="h-px w-8 bg-gradient-accent" aria-hidden />
        {kicker}
      </p>
      <h2 className="rise display mt-3 max-w-[24ch] text-[30px] md:text-[44px]" style={d(1)}>
        {title}
      </h2>
      {intro ? (
        <p className="rise measure mt-4 text-grey" style={d(2)}>
          {intro}
        </p>
      ) : null}
    </div>
  );
}

export function Chip({ children, tone = "soft" }: { children: ReactNode; tone?: "soft" | "live" | "outline" }) {
  const cls =
    tone === "live"
      ? "bg-accent/15 text-accent-strong border border-accent/40"
      : tone === "outline"
        ? "border border-line text-ink"
        : "bg-tint text-grey";
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[13px] font-semibold ${cls}`}>
      {tone === "live" ? <span className="size-1.5 rounded-full bg-accent-strong" aria-hidden /> : null}
      {children}
    </span>
  );
}
