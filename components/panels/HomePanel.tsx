import Image from "next/image";
import { howIWork, profile } from "@/content/site";
import photo from "@/public/images/shreya.webp";
import { d } from "./shared";

/** Cut-out portrait on a glowing blue halo, with crisp edges. */
function Portrait({ className = "", sizes }: { className?: string; sizes: string }) {
  return (
    <div className={`relative ${className}`}>
      <div aria-hidden className="absolute inset-x-[6%] bottom-[4%] top-[10%] rounded-full bg-[radial-gradient(circle_at_50%_45%,rgba(124,196,255,0.55),rgba(47,124,240,0.25)_45%,transparent_70%)] blur-2xl" />
      <div aria-hidden className="absolute left-1/2 top-[6%] aspect-square w-[92%] -translate-x-1/2 rounded-full border border-accent/30" />
      <div aria-hidden className="absolute left-1/2 top-[12%] aspect-square w-[78%] -translate-x-1/2 rounded-full border border-dashed border-aqua/20" />
      {/* Only the bottom is cropped, along a curve; the top keeps the cut-out outline. */}
      <div className="relative overflow-hidden" style={{ borderRadius: "0 0 50% 50% / 0 0 40% 40%" }}>
        <Image src={photo} alt="Shreya Sinha, smiling, wearing glasses" priority sizes={sizes} className="h-auto w-full" />
      </div>
    </div>
  );
}

export default function HomePanel() {
  return (
    <div>
      <div className="grid items-center gap-8 md:grid-cols-12 md:gap-6">
        <div className="md:col-span-7">
          <p className="rise text-[15px] font-semibold text-accent-strong" style={d(0)}>
            {profile.status}
          </p>

          <div className="mt-5 flex items-center justify-between gap-3">
            <h1
              className="rise display whitespace-nowrap text-[clamp(28px,8.2vw,40px)] md:text-[clamp(40px,5.2vw,72px)]"
              style={{ ...d(1), lineHeight: 1 }}
            >
              Shreya <span className="text-gradient">Sinha</span>
            </h1>
            <Portrait className="rise w-[96px] shrink-0 md:hidden" sizes="96px" />
          </div>

          <p className="rise display mt-6 max-w-[26ch] text-[22px] md:text-[26px]" style={{ ...d(2), lineHeight: 1.18 }}>
            A product builder who thinks like an engineer and starts with the <span className="text-gradient">customer.</span>
          </p>
          <p className="rise measure mt-4 text-[16px] text-grey" style={d(3)}>
            {profile.subline}
          </p>
          <div className="rise mt-6 flex flex-wrap gap-3" style={d(4)}>
            <a
              href="#projects"
              className="bg-gradient-accent inline-flex min-h-12 items-center rounded-full px-6 text-[15px] font-semibold text-on-accent shadow-[0_10px_40px_-10px_rgba(90,170,255,0.8)] transition-transform hover:-translate-y-0.5"
            >
              See my projects →
            </a>
            <a
              href="#contact"
              className="glass inline-flex min-h-12 items-center rounded-full px-6 text-[15px] font-semibold transition-colors hover:border-accent/60"
            >
              Get in touch
            </a>
          </div>
        </div>

        <div className="rise relative hidden md:col-span-5 md:block" style={d(2)}>
          <Portrait className="mx-auto w-full max-w-[310px]" sizes="310px" />
        </div>
      </div>

      <section aria-label="How I work" className="rise mt-8 md:mt-6" style={d(5)}>
        <p className="label">How I work</p>
        <ol className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {howIWork.map((s, i) => (
            <li key={s.step} className="glass spot relative rounded-2xl px-5 py-4">
              <p className="flex items-baseline gap-2.5">
                <span className="display text-gradient text-[15px] tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <span className="display text-[17px]">{s.step}</span>
              </p>
              <p className="mt-1.5 text-[14px] leading-snug text-grey">{s.proof}</p>
              {i < howIWork.length - 1 ? (
                <span
                  aria-hidden
                  className="absolute -right-[11px] top-1/2 z-10 hidden size-5 -translate-y-1/2 place-items-center rounded-full bg-surface text-[12px] text-accent-strong ring-1 ring-line lg:grid"
                >
                  →
                </span>
              ) : null}
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
