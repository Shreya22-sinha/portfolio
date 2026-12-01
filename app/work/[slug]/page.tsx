import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import MakerChecker from "@/components/MakerChecker";
import Nav from "@/components/Nav";
import { Container } from "@/components/ui";
import { caseStudies, getCaseStudy, type Block } from "@/content/work";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  return {
    title: `${study.title} case study`,
    description: `${study.tldr.problem} ${study.tldr.shipped}`,
  };
}

function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.kind) {
          case "p":
            return (
              <p key={i} className="measure mt-4 text-grey">
                {b.text}
              </p>
            );
          case "list":
            return (
              <ul key={i} className="measure mt-4">
                {b.items.map((item) => (
                  <li key={item} className="flex gap-4 border-b border-line py-3.5 text-grey first:border-t">
                    <span className="mt-[11px] h-[3px] w-4 shrink-0 rounded-full bg-accent" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            );
          case "cards":
            return (
              <div key={i} className="mt-5 grid gap-4 sm:grid-cols-2">
                {b.items.map((c) => (
                  <div key={c.title} className="rounded-2xl border border-line bg-surface/80 p-5">
                    <h3 className="display text-[18px]">{c.title}</h3>
                    <p className="mt-2 text-[15.5px] leading-relaxed text-grey">{c.body}</p>
                  </div>
                ))}
              </div>
            );
          case "flow":
            return (
              <ol key={i} className="mt-6 grid gap-3 md:grid-cols-4" aria-label="User flow">
                {b.steps.map((s, n) => (
                  <li key={s} className="rounded-xl border border-line bg-surface/80 p-4">
                    <span className="display block text-[22px] tabular-nums text-accent">{n + 1}</span>
                    <span className="mt-1 block text-[15px] font-semibold leading-snug">{s}</span>
                  </li>
                ))}
              </ol>
            );
          case "funnel":
            return (
              <div key={i} className="mt-5 overflow-hidden rounded-2xl border border-line">
                <div className="bg-accent/10 px-5 py-4">
                  <p className="text-[14px] text-grey">North Star metric</p>
                  <p className="display mt-1 text-[22px] md:text-[26px]">{b.northStar}</p>
                </div>
                <ol>
                  {b.steps.map((s, n) => (
                    <li
                      key={s}
                      className="flex items-center gap-4 border-t border-line bg-surface/80 py-3 pr-5"
                      style={{ paddingLeft: `${20 + n * 20}px` }}
                    >
                      <span className="display w-6 text-[18px] tabular-nums text-accent">{n + 1}</span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ol>
              </div>
            );
          case "figure":
            return <MakerChecker key={i} />;
        }
      })}
    </>
  );
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const idx = caseStudies.findIndex((c) => c.slug === slug);
  const next = caseStudies[(idx + 1) % caseStudies.length];
  const pill = "inline-flex min-h-12 items-center rounded-full px-6 text-[15px] font-semibold transition-colors";
  const back = study.featured ? { href: "/#projects", label: "← All projects" } : { href: "/#experience", label: "← Experience" };

  return (
    <>
      <Nav />
      <main id="main">
        <Container className="pt-8 md:pt-12">
          <Link href={back.href} className="label hover:text-ink">
            {back.label}
          </Link>
        </Container>

        <article>
          <Container className="pb-12 pt-8 md:pb-16">
            <div className="rule pt-4">
              <p className="label">
                {study.kicker} · {study.period} · {study.readMinutes} min read
              </p>
              <h1 className="display mt-5 text-[clamp(40px,7vw,88px)]">{study.title}</h1>
            </div>

            <div className="mt-10">
              <div className="max-w-[900px]">
                <div className="rounded-2xl border border-line bg-surface/90 p-6 md:p-8">
                  <dl className="grid gap-4">
                    {(
                      [
                        ["Problem", study.tldr.problem],
                        ["What I shipped", study.tldr.shipped],
                        ["Result", study.tldr.result],
                      ] as const
                    ).map(([k, v]) => (
                      <div key={k} className="grid gap-1 md:grid-cols-[140px_1fr] md:gap-6">
                        <dt className="text-[14.5px] text-grey">{k}</dt>
                        <dd>{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <dl className="mt-6 grid grid-cols-2 border-t border-line md:grid-cols-4">
                  {study.context.map((c) => (
                    <div key={c.label} className="border-b border-line py-3 pr-4">
                      <dt className="text-[14px] text-grey">{c.label}</dt>
                      <dd className="mt-0.5 text-[15.5px] font-semibold leading-snug">{c.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-6 flex flex-wrap gap-3">
                  {study.links.tryIt ? (
                    <a href={study.links.tryIt} target="_blank" rel="noopener noreferrer" className={`${pill} bg-accent text-on-accent hover:bg-accent-strong`}>
                      Try it ↗
                    </a>
                  ) : null}
                  {study.links.prd ? (
                    <a href={study.links.prd} target="_blank" rel="noopener noreferrer" className={`${pill} border border-grey/50 hover:border-accent hover:text-accent`}>
                      Read the PRD ↗
                    </a>
                  ) : null}
                  {study.links.devpost ? (
                    <a href={study.links.devpost} target="_blank" rel="noopener noreferrer" className={`${pill} border border-grey/50 hover:border-accent hover:text-accent`}>
                      Devpost ↗
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </Container>

          {study.sections.map((s, i) => (
            <section key={s.label} aria-labelledby={`s-${i}`} className="py-10 md:py-14">
              <Container>
                <div className="grid gap-4 border-t-2 border-line pt-5 md:grid-cols-12 md:gap-10">
                  <p className="label md:col-span-4">
                    <span className="tabular-nums text-accent">{String(i + 1).padStart(2, "0")}</span>
                    <span className="ml-3">{s.label}</span>
                  </p>
                  <div className="md:col-span-8">
                    <h2 id={`s-${i}`} className="display text-[26px] md:text-[34px]" style={{ lineHeight: 1.12 }}>
                      {s.heading}
                    </h2>
                    <Blocks blocks={s.blocks} />
                  </div>
                </div>
              </Container>
            </section>
          ))}
        </article>

        <section aria-label="Next" className="mt-10 border-t border-line bg-surface/70">
          <Container className="grid gap-8 py-14 md:grid-cols-2 md:py-20">
            <div>
              <p className="label">Next case study</p>
              <Link href={`/work/${next.slug}`} className="group mt-3 block">
                <span className="display block text-[34px] group-hover:text-accent md:text-[52px]">{next.title} →</span>
                <span className="mt-2 block text-grey">{next.summary}</span>
              </Link>
            </div>
            <div className="flex flex-wrap items-end gap-3 md:justify-end">
              <Link href="/" className={`${pill} border border-grey/50 hover:border-accent hover:text-accent`}>
                ← Home
              </Link>
              <Link href="/#contact" className={`${pill} bg-accent text-on-accent hover:bg-accent-strong`}>
                Talk to me about this
              </Link>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
