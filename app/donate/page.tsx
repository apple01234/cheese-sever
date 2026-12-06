import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";

export const metadata: Metadata = { title: "서버 후원" };

const SUPPORTERS = [
  "루옌님", "히베오님", "이임님", "구름이달수님", "반토님",
  "메리님", "리묘님", "리온님", "제니님", "붉여우님", "라뚜님",
  "윤냥님", "올리버유님", "눈룽지", "마제룬님", "코코님", "라옹잉님",
];

export default function DonatePage() {
  return (
    <>
      <PageHero
        eyebrow="SUPPORTERS"
        title="치즈 서버 후원자분들"
        subtitle="컨텐츠들을 개발하기 위하여 투자를 받고있습니다. 후원해주신 모든 분들께 감사드립니다! 💛"
      />
      <Section className="grid items-start gap-10 lg:grid-cols-[1fr_1.2fr]">
        <div className="card overflow-hidden p-2">
          <Image src="/images/donate.png" alt="치즈서버 후원 안내" width={583} height={360} className="h-auto w-full rounded-xl" />
        </div>
        <ul className="flex flex-wrap gap-3">
          {SUPPORTERS.map((name, i) => (
            <li
              key={name}
              className="animate-rise rounded-xl border border-cheese/25 bg-ink-2 px-5 py-3 text-lg font-bold text-cheese-soft transition hover:-translate-y-0.5 hover:border-cheese hover:text-cheese"
              style={{ animationDelay: `${i * 40}ms` }}
            >
              🧀 {name}
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
