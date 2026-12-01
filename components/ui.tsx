import Link from "next/link";
import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1240px] px-5 md:px-10 ${className}`}>{children}</div>;
}

export function Section({
  id,
  index,
  label,
  title,
  intro,
  children,
  className = "",
}: {
  id: string;
  index: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`py-16 md:py-24 ${className}`}>
      <Container>
        <div className="rule pt-4">
          <p className="label flex gap-3">
            <span className="tabular-nums text-accent">{index}</span>
            <span>{label}</span>
          </p>
          <h2 id={`${id}-title`} className="display mt-5 text-[30px] md:text-[48px]">
            {title}
          </h2>
          {intro ? <p className="measure mt-5 text-grey">{intro}</p> : null}
        </div>
        <div className="mt-10 md:mt-14">{children}</div>
      </Container>
    </section>
  );
}

type BtnProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost" | "onAccent" | "onAccentGhost";
  external?: boolean;
  className?: string;
  download?: boolean;
};

const variants = {
  primary: "bg-accent text-on-accent hover:bg-accent-strong",
  ghost: "border border-grey/50 text-ink hover:border-accent hover:text-accent",
  onAccent: "bg-on-accent text-accent hover:bg-ink hover:text-bg",
  onAccentGhost: "border-2 border-on-accent text-on-accent hover:bg-on-accent hover:text-accent",
};

export function Button({ href, children, variant = "primary", external, className = "", download }: BtnProps) {
  const cls = `inline-flex min-h-12 items-center gap-2 rounded-full px-6 text-[15px] font-semibold transition-colors ${variants[variant]} ${className}`;
  if (external || download) {
    return (
      <a
        href={href}
        className={cls}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...(download ? { download: true } : {})}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

export function StatusChip({ children, solid }: { children: ReactNode; solid: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[14px] font-semibold ${
        solid ? "bg-accent text-on-accent" : "border border-current"
      }`}
    >
      {children}
    </span>
  );
}
