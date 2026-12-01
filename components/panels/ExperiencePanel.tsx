import Link from "next/link";
import { experience } from "@/content/site";
import { ChapterHead, Chip, d } from "./shared";

export default function ExperiencePanel() {
  return (
    <div>
      <ChapterHead
        kicker="Experience"
        title={
          <>
            Engineering roles, <span className="text-gradient">product thinking</span>
          </>
        }
        intro="What I owned, who I worked with, and what changed because of it."
      />

      <div className="mt-8 grid gap-10">
        {experience.map((job, j) => (
          <section key={job.role} aria-label={`${job.role}, ${job.org}`} className="rise" style={d(3 + j * 2)}>
            {/* Role header: the title is the most prominent line. */}
            <div className="glass flex flex-col gap-4 rounded-3xl p-5 md:flex-row md:items-start md:justify-between md:p-6">
              <div className="min-w-0">
                <h3 className="display text-gradient text-[24px] md:text-[32px]" style={{ lineHeight: 1.1 }}>
                  {job.role}
                </h3>
                <p className="mt-1.5 font-semibold">{job.org}</p>
                <p className="text-[14px] text-grey">{job.orgNote}</p>
                <p className="measure mt-3 text-[15px] leading-relaxed text-grey">{job.summary}</p>
              </div>
              <div className="flex shrink-0 flex-col gap-3 md:items-end">
                {job.period ? (
                  <span className="inline-flex w-fit items-center rounded-full bg-gradient-accent px-3.5 py-1 text-[13.5px] font-semibold text-on-accent">
                    {job.period}
                  </span>
                ) : null}
                <ul className="flex flex-wrap gap-1.5 md:max-w-[300px] md:justify-end" aria-label="Skills used">
                  {job.skills.map((s) => (
                    <li key={s}>
                      <Chip>{s}</Chip>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Highlights: outcome first, then problem → what I did → impact. */}
            <ol className={`mt-3 grid gap-3 ${job.highlights.length > 1 ? "md:grid-cols-3" : "md:grid-cols-1"}`}>
              {job.highlights.map((h) => (
                <li key={h.title} className="glass spot flex flex-col rounded-2xl p-5">
                  <p className="text-[13px] font-semibold text-accent-strong">{h.skill}</p>
                  <h4 className="display mt-1.5 text-[18px]" style={{ lineHeight: 1.2 }}>
                    {h.title}
                  </h4>
                  <dl className={`mt-4 grid content-start gap-3 text-[14.5px] leading-relaxed ${job.highlights.length > 1 ? "" : "md:grid-cols-3"}`}>
                    <div>
                      <dt className="font-semibold">The problem</dt>
                      <dd className="mt-0.5 text-grey">{h.problem}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold">What I did</dt>
                      <dd className="mt-0.5 text-grey">{h.action}</dd>
                    </div>
                    <div className="rounded-xl bg-accent/10 p-3 ring-1 ring-accent/30">
                      <dt className="font-semibold text-accent-strong">Impact</dt>
                      <dd className="mt-0.5">{h.impact}</dd>
                    </div>
                  </dl>
                  {h.link ? (
                    <Link href={h.link.href} className="mt-auto pt-4 text-[14.5px] font-semibold text-accent-strong hover:text-ink">
                      {h.link.label} →
                    </Link>
                  ) : null}
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </div>
  );
}
