import type { Metadata } from "next";
import Image from "next/image";
import CopyCommand from "@/components/CopyCommand";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";

export const metadata: Metadata = { title: "게임 내 후원 시스템" };

const PLATFORMS = [
  {
    name: "치지직",
    img: { src: "/images/ex.png", w: 758, h: 118 },
    format: "/후원연동 추가 마크닉네임 치지직 UUID",
    example: "/후원연동 추가 치지직 KIMMINCHUN bbcbfd1b6f6f5de3111eacdb8f2ea48e",
  },
  {
    name: "아프리카",
    img: { src: "/images/ex2.png", w: 493, h: 113 },
    format: "/후원연동 추가 마크닉네임 아프리카 UUID",
    example: "/후원연동 추가 아프리카 KIMMINCHUN minjun99",
  },
];

export default function SystemPage() {
  return (
    <>
      <PageHero
        eyebrow="DONATION API"
        title="인게임 후원 API 적용방법"
        subtitle="시청자 치즈후원을 게임 안으로! 방송 플랫폼별로 아래 명령어를 입력해 연동하세요."
      />
      <Section className="grid gap-8 lg:grid-cols-2">
        {PLATFORMS.map((p, i) => (
          <article key={p.name} className="card flex flex-col gap-6 p-7">
            <header className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cheese font-bold text-ink">
                {i + 1}
              </span>
              <h2 className="font-display text-3xl text-cheese">{p.name} API 적용 방법</h2>
            </header>
            <div className="overflow-hidden rounded-xl border border-cheese/10 bg-white/5 p-3">
              <Image src={p.img.src} alt={`${p.name} UUID 확인 위치`} width={p.img.w} height={p.img.h} className="h-auto w-full" />
            </div>
            <div className="space-y-3">
              <p className="text-sm font-semibold text-cheese/60">명령어 형식</p>
              <CopyCommand command={p.format} />
              <p className="pt-2 text-sm font-semibold text-cheese/60">예시</p>
              <CopyCommand command={p.example} />
            </div>
          </article>
        ))}
      </Section>
    </>
  );
}
