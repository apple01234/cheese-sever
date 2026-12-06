import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";

export const metadata: Metadata = { title: "갈려나간 사람들" };

const PEOPLE = [
  { role: "치즈서버 개발자", name: "민준님", emoji: "⚙️" },
  { role: "웹페이지 개발자", name: "판타스틱파이", emoji: "🎨" },
];

export default function CreditsPage() {
  return (
    <>
      <PageHero eyebrow="CREDITS" title="갈려나간 사람들..." subtitle="치즈서버 개발에 참여한 사람들 명단" />
      <Section className="grid gap-6 md:grid-cols-2">
        {PEOPLE.map((p) => (
          <div key={p.name} className="card group relative overflow-hidden p-10 text-center">
            <span className="block text-6xl transition-transform duration-500 group-hover:rotate-[360deg]" aria-hidden>
              {p.emoji}
            </span>
            <p className="mt-6 text-sm font-bold tracking-widest text-cheese/60">{p.role}</p>
            <p className="mt-2 font-display text-5xl text-cheese md:text-6xl">{p.name}</p>
          </div>
        ))}
      </Section>
    </>
  );
}
