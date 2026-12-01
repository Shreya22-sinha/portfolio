import { about } from "@/content/site";
import { ChapterHead, d } from "./shared";

export default function AboutPanel() {
  return (
    <div>
      <ChapterHead kicker="About" title={<>From engineer to <span className="text-gradient">product builder</span></>} />
      <div className="mt-8 grid gap-6 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-6">
          <p className="rise display text-[20px] md:text-[24px]" style={{ ...d(3), lineHeight: 1.3 }}>
            {about.intro}
          </p>
          <p className="rise mt-4 text-[16px] leading-relaxed text-grey" style={d(3)}>
            {about.introMore}
          </p>
          <div className="rise mt-6 grid gap-3 sm:grid-cols-3" style={d(4)}>
            {about.focus.map((b) => (
              <div key={b.title} className="glass spot rounded-2xl p-4">
                <h3 className="display text-gradient text-[17px]">{b.title}</h3>
                <p className="mt-1.5 text-[14px] leading-snug text-grey">{b.body}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:col-span-6">
          <div className="rise glass rounded-2xl p-5" style={d(5)}>
            <h3 className="label">Education</h3>
            <ul className="mt-2">
              {about.education.map((e) => (
                <li key={e.degree} className="flex items-baseline justify-between gap-4 border-b border-line py-2.5 last:border-0">
                  <span>
                    <span className="font-semibold">
                      {e.degree}, {e.school}
                    </span>
                    <span className="block text-[14px] text-grey">{e.detail}</span>
                  </span>
                  <span className="shrink-0 text-[14px] tabular-nums text-grey">{e.years}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rise glass rounded-2xl p-5" style={d(6)}>
            <h3 className="label">Skills</h3>
            <dl className="mt-2 grid gap-2.5">
              {about.skills.map((s) => (
                <div key={s.group} className="grid gap-1 sm:grid-cols-[96px_1fr] sm:gap-3">
                  <dt className="text-[14px] font-semibold text-accent-strong">{s.group}</dt>
                  <dd className="text-[14px] leading-snug text-grey">{s.items}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
