import Link from "next/link";
import { profile } from "@/content/site";
import Logo from "./Logo";
import { Container } from "./ui";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <Container className="flex flex-col gap-3 py-8 text-[14.5px] text-grey md:flex-row md:items-center md:justify-between">
        <Link href="/" className="flex items-center gap-3 hover:text-ink">
          <Logo size={26} />
          <span>
            <span className="font-semibold text-ink">{profile.name}</span> · Product portfolio
          </span>
        </Link>
        <p>{profile.updated}</p>
      </Container>
    </footer>
  );
}
