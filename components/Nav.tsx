import Link from "next/link";
import { nav, profile } from "@/content/site";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import { Container } from "./ui";

/** Top bar for the inner pages (case studies, more projects). The home page has its own in Deck. */
export default function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/70 backdrop-blur-xl">
      <Container className="flex h-[72px] items-center gap-6">
        <Link href="/" className="group flex shrink-0 items-center gap-3" aria-label="Shreya Sinha, home">
          <Logo />
          <span className="display hidden text-[18px] tracking-tight group-hover:text-accent-strong sm:inline">
            Shreya Sinha
          </span>
        </Link>
        <nav aria-label="Main" className="-mx-2 flex min-w-0 flex-1 overflow-x-auto md:justify-end">
          <ul className="flex items-center gap-1 whitespace-nowrap">
            {nav.map((item) => (
              <li key={item.href} className={item.label === "Research" || item.label === "About" ? "hidden md:block" : ""}>
                <Link
                  href={item.href}
                  className="block rounded-full px-3 py-2 text-[15px] text-grey transition-colors hover:bg-tint hover:text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ThemeToggle />
        <a
          href={profile.resume}
          className="bg-gradient-accent hidden h-11 shrink-0 items-center rounded-full px-5 text-[15px] font-semibold text-on-accent md:inline-flex"
        >
          Résumé
        </a>
      </Container>
    </header>
  );
}
