import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import { Button, Container } from "@/components/ui";
import { moreProjects } from "@/content/site";
import { caseStudies } from "@/content/work";

export const metadata: Metadata = {
  title: "More projects",
  description: "SmartTraffic AI, fraud detection and a bill-splitting app: problem, decision and outcome for each.",
};

const parts = [
  { key: "problem", label: "Problem" },
  { key: "decision", label: "What I decided" },
  { key: "outcome", label: "Outcome" },
] as const;

export default function ProjectsPage() {
  const featured = caseStudies.filter((c) => c.featured);
  return (
    <>
      <Nav />
      <main id="main">
        <Container className="pt-8 md:pt-12">
          <Link href="/#projects" className="label hover:text-ink">
            ← Back to home
          </Link>
          <div className="rule mt-8 pt-4">
            <p className="label">More projects</p>
            <h1 className="display mt-5 text-[clamp(40px,7vw,80px)]">More projects</h1>
            <p className="measure mt-5 text-grey">
              Research, ML and a time-boxed build. Each one is written the same way: the problem, the decision I made, and
              what came of it.
            </p>
          </div>
        </Container>

        <Container className="py-12 md:py-16">
          <div className="grid gap-6">
            {moreProjects.map((p) => (
              <article
                key={p.id}
                id={p.id}
                className="grid scroll-mt-24 gap-6 rounded-2xl border border-line bg-surface/80 p-6 md:grid-cols-12 md:gap-10 md:p-9"
              >
                <div className="md:col-span-4">
                  <p className="label">{p.kicker}</p>
                  <p className="display mt-5 text-[72px] tabular-nums text-accent md:text-[96px]" style={{ lineHeight: 0.9 }}>
                    {p.value}
                  </p>
                  <p className="label mt-2">{p.valueLabel}</p>
                </div>
                <div className="md:col-span-8">
                  <h2 className="display text-[28px] md:text-[34px]" style={{ lineHeight: 1.1 }}>
                    {p.title}
                  </h2>
                  <p className="label mt-2">
                    {p.stack}
                    {p.period ? ` · ${p.period}` : ""}
                  </p>
                  <dl className="mt-6 grid gap-px overflow-hidden rounded-xl bg-line">
                    {parts.map((part) => (
                      <div
                        key={part.key}
                        className={`grid gap-1 p-4 md:grid-cols-[150px_1fr] md:gap-6 ${part.key === "outcome" ? "bg-accent/10" : "bg-surface"}`}
                      >
                        <dt className="text-[14px] font-semibold text-accent">{part.label}</dt>
                        <dd className={`text-[15.5px] leading-relaxed ${part.key === "outcome" ? "text-ink" : "text-grey"}`}>
                          {p[part.key]}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    {p.tags.map((t) => (
                      <span key={t} className="rounded-full bg-surface-2 px-2.5 py-1 text-[13px] text-grey">
                        {t}
                      </span>
                    ))}
                    {p.links.map((l) => (
                      <a
                        key={l.href}
                        href={l.href}
                        className="ml-2 text-[15px] font-semibold text-accent hover:text-accent-strong"
                        {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      >
                        {l.label} {l.href.startsWith("http") ? "↗" : "→"}
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 rounded-2xl border border-line bg-surface/60 p-6 md:p-8">
            <p className="display text-[20px]">The three live products</p>
            <ul className="mt-4 flex flex-wrap gap-3">
              {featured.map((c) => (
                <li key={c.slug}>
                  <Button href={`/work/${c.slug}`} variant="ghost">
                    {c.title} →
                  </Button>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
