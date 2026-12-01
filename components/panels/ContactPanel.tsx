import Link from "next/link";
import { contact, profile } from "@/content/site";
import CopyEmail from "../CopyEmail";
import { d } from "./shared";

const pill = "inline-flex min-h-12 items-center rounded-full px-6 text-[15px] font-semibold transition-all";

export default function ContactPanel() {
  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(profile.emailSubject)}`;
  return (
    <div>
      <p className="rise label flex items-center gap-3" style={d(0)}>
        <span className="h-px w-8 bg-gradient-accent" aria-hidden />
        Contact
      </p>
      <h2 className="rise display mt-4 text-[44px] md:text-[96px]" style={d(1)}>
        Hiring an APM? <span className="text-gradient">Let&apos;s talk.</span>
      </h2>
      <p className="rise measure mt-5 text-[18px] text-grey md:text-[20px]" style={d(2)}>
        {contact.line}
      </p>
      <p className="rise mt-5 break-all text-[18px] font-semibold md:text-[22px]" style={d(3)}>
        {profile.email}
      </p>
      <div className="rise mt-6 flex flex-wrap gap-3" style={d(4)}>
        <CopyEmail
          email={profile.email}
          className={`${pill} bg-gradient-accent cursor-pointer text-on-accent shadow-[0_10px_40px_-10px_rgba(90,170,255,0.8)] hover:-translate-y-0.5`}
        />
        <a href={mailto} className={`${pill} glass hover:border-accent/60`}>
          Email me
        </a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={`${pill} glass hover:border-accent/60`}>
          LinkedIn ↗
        </a>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className={`${pill} glass hover:border-accent/60`}>
          GitHub ↗
        </a>
        <a href={profile.resume} className={`${pill} glass hover:border-accent/60`}>
          Résumé (PDF)
        </a>
      </div>

      <Link
        href="/projects"
        className="rise glass spot group mt-10 flex items-center justify-between gap-4 rounded-3xl px-6 py-5 transition-colors hover:border-accent/60 md:max-w-[640px]"
        style={d(5)}
      >
        <span>
          <span className="label block">Keep exploring</span>
          <span className="display mt-1 block text-[20px]">More projects and case studies</span>
        </span>
        <span className="bg-gradient-accent grid size-12 shrink-0 place-items-center rounded-full text-[20px] text-on-accent transition-transform group-hover:translate-x-1" aria-hidden>
          →
        </span>
      </Link>
    </div>
  );
}
