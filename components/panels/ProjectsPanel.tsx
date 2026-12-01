import Link from "next/link";
import { moreProjects } from "@/content/site";
import { caseStudies } from "@/content/work";
import { Chip, ChapterHead, d } from "./shared";

export default function ProjectsPanel() {
  const featured = caseStudies.filter((c) => c.featured);
  return (
    <div>
      <ChapterHead kicker="Projects" title={<>Three live products, from <span className="text-gradient">problem to shipped</span></>} />

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {featured.map((s, i) => (
          <article
            key={s.slug}
            className="rise glass spot group relative flex flex-col rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/60"
            style={d(3 + i)}
          >
            <div className="flex items-start justify-between gap-3">
              <p className="text-[13.5px] text-grey">{s.kicker}</p>
              <Chip tone="live">Live</Chip>
            </div>
            <div className="mt-4 flex items-end gap-3">
              <p className="display text-gradient text-[52px] tabular-nums" style={{ lineHeight: 0.9 }}>
                {s.numeral}
              </p>
              <p className="pb-1 text-[13.5px] leading-tight text-grey">{s.numeralLabel}</p>
            </div>
            <h3 className="display mt-4 text-[24px]">
              <Link href={`/work/${s.slug}`} className="after:absolute after:inset-0 group-hover:text-accent-strong">
                {s.title}
              </Link>
            </h3>
            <p className="mt-2 flex-1 text-[15px] leading-relaxed text-grey">{s.summary}</p>
            <p className="mt-4 border-t border-line pt-3 text-[14px] leading-snug">
              <span className="font-semibold text-accent-strong">Trade-off: </span>
              <span className="text-grey">{s.card.tradeoff}</span>
            </p>
            <div className="relative z-10 mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[14.5px] font-semibold">
              <Link href={`/work/${s.slug}`} className="text-ink hover:text-accent-strong">
                Case study →
              </Link>
              {s.links.tryIt ? (
                <a href={s.links.tryIt} target="_blank" rel="noopener noreferrer" className="link">
                  Try it ↗
                </a>
              ) : null}
            </div>
          </article>
        ))}
      </div>

      <Link
        href="/projects"
        className="rise glass spot group mt-4 flex flex-col items-start justify-between gap-3 rounded-3xl px-6 py-5 transition-colors hover:border-accent/60 md:flex-row md:items-center"
        style={d(6)}
      >
        <span>
          <span className="display block text-[19px]">More projects</span>
          <span className="text-[14.5px] text-grey">{moreProjects.map((p) => p.title).join(" · ")}</span>
        </span>
        <span className="bg-gradient-accent inline-flex h-11 items-center rounded-full px-5 text-[15px] font-semibold text-on-accent transition-transform group-hover:translate-x-1">
          See more projects →
        </span>
      </Link>
    </div>
  );
}
