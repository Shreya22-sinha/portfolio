import { research } from "@/content/site";
import { Chip, ChapterHead, d } from "./shared";

export default function ResearchPanel() {
  return (
    <div>
      <ChapterHead
        kicker="Research"
        title={<>Three papers, one habit: <span className="text-gradient">decide on evidence</span></>}
        intro={research.intro}
      />
      <ol className="mt-8 grid gap-3">
        {research.papers.map((p, i) => (
          <li
            key={p.title}
            className="rise glass spot grid gap-3 rounded-2xl p-5 md:grid-cols-[64px_1fr_auto] md:items-center md:gap-6 md:p-6"
            style={d(3 + i)}
          >
            <span className="display text-gradient text-[28px] tabular-nums">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <h3 className="text-[17px] font-semibold leading-snug">{p.title}</h3>
              <p className="mt-1 text-[14.5px] text-grey">
                {p.authors} · {p.venue}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 md:justify-end">
              <Chip tone={p.accepted ? "live" : "outline"}>{p.status}</Chip>
              {p.pdf ? (
                <a
                  href={p.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-accent inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-[14px] font-semibold text-on-accent transition-transform hover:-translate-y-0.5"
                  aria-label={`View paper: ${p.title} (PDF, opens in a new tab)`}
                >
                  View paper ↗
                </a>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
