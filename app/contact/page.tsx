import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";

export const metadata: Metadata = { title: "문의" };

const LINKS = [
  { label: "민준님 GITHUB", href: "https://github.com/Minjun999", kind: "github" },
  { label: "웹개발자 GITHUB", href: "https://github.com/apple01234", kind: "github" },
  { label: "민준님 채널", href: "https://chzzk.naver.com/bbcbfd1b6f6f5de3111eacdb8f2ea48e", kind: "chzzk" },
  { label: "웹개발자 채널", href: "https://chzzk.naver.com/92f30e48095da7fd246e791084030e12", kind: "chzzk" },
] as const;

function Icon({ kind }: { kind: "github" | "chzzk" }) {
  if (kind === "github") {
    return (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z" />
      </svg>
    );
  }
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <rect x="2" y="5" width="20" height="14" rx="3" />
      <path d="M10 9l5 3-5 3z" fill="currentColor" />
    </svg>
  );
}

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="CONTACT" title="문의" subtitle="궁금한 점이 있다면 아래 채널로 연락주세요." />
      <Section className="grid gap-5 sm:grid-cols-2">
        {LINKS.map((l) => (
          <a
            key={l.href}
            href={l.href}
            target="_blank"
            rel="noreferrer"
            className="card group flex items-center gap-5 p-7 transition hover:-translate-y-1 hover:border-cheese/50"
          >
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-cheese/10 text-cheese transition group-hover:bg-cheese group-hover:text-ink">
              <Icon kind={l.kind} />
            </span>
            <span className="min-w-0">
              <span className="block font-display text-2xl text-cheese">{l.label}</span>
              <span className="block truncate text-sm text-cheese-soft/60">{l.href.replace("https://", "")}</span>
            </span>
            <span className="ml-auto text-cheese transition-transform group-hover:translate-x-1" aria-hidden>↗</span>
          </a>
        ))}
      </Section>
    </>
  );
}
