import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";

export const metadata: Metadata = { title: "컨텐츠" };

const FEATURES = [
  {
    id: "farm",
    title: "농사",
    img: { src: "/images/farm.png", w: 1200, h: 720 },
    lines: [
      "마크의 기본적인 농작물 말고도 다양한 농작물을 추가하고자 합니다.",
      "건차시스템을 사용한 땅 보호기능을 활용합니다.",
      "계절에 맞는 농작물이 있습니다.",
    ],
  },
  {
    id: "rpg",
    title: "RPG",
    img: { src: "/images/RPG.png", w: 497, h: 341 },
    lines: [
      "마크 몬스터 스폰개념이 아닙니다.",
      "힘들게 몬스터의 서식지를 찾는 것이 아니라 NPC처럼 시간이 지나면 리스폰되게 해보고자 합니다.",
    ],
  },
  {
    id: "costume",
    title: "코스튬",
    img: { src: "/images/cos.png", w: 1227, h: 932 },
    lines: [
      "심심한 캐릭터에게 멋진 옷을 입혀주세요!!",
      "근데 그냥 돈으로 산다고 안했습니다?",
      "우리가 무슨 민족? 도파민의 민족~~",
    ],
  },
  {
    id: "pet",
    title: "펫",
    img: { src: "/images/pet.png", w: 472, h: 382 },
    lines: ["혼자서는 심심하시죠? 나만의 반려동물을 키워보세요!", "귀여움이 지구를 지배합니다!"],
  },
];

export default function ContentsPage() {
  return (
    <>
      <PageHero
        eyebrow="SEASON 2 CONTENTS"
        title="치즈서버2에서 즐길 수 있는 것"
        subtitle="(모드를 넣지 않음으로써 사용자의 부담을 줄였습니다.)"
      />

      <Section className="pb-0 md:pb-0">
        <h2 className="mb-5 font-display text-2xl text-cheese">목차</h2>
        <nav className="flex flex-wrap gap-3" aria-label="목차">
          {FEATURES.map((f, i) => (
            <a
              key={f.id}
              href={`#${f.id}`}
              className="rounded-xl border border-cheese/25 bg-ink-2 px-5 py-3 font-bold text-cheese-soft transition hover:border-cheese hover:text-cheese"
            >
              <span className="mr-2 text-cheese/50">{i + 1}.</span>
              {f.title}
            </a>
          ))}
        </nav>
      </Section>

      <Section className="space-y-20 md:space-y-28">
        {FEATURES.map((f, i) => (
          <article
            key={f.id}
            id={f.id}
            className="grid scroll-mt-24 items-center gap-8 md:grid-cols-2 md:gap-14"
          >
            <div className={`card relative overflow-hidden p-6 ${i % 2 ? "md:order-2" : ""}`}>
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,rgb(255_201_60/0.15),transparent_65%)]" />
              <Image
                src={f.img.src}
                alt={`${f.title} 미리보기`}
                width={f.img.w}
                height={f.img.h}
                className="relative mx-auto max-h-80 w-auto object-contain transition-transform duration-500 hover:scale-105"
              />
            </div>
            <div>
              <p className="font-mono text-sm text-cheese/50">0{i + 1}</p>
              <h2 className="mt-1 font-display text-4xl text-cheese md:text-5xl">{f.title}</h2>
              <ul className="mt-6 space-y-3">
                {f.lines.map((line) => (
                  <li key={line} className="flex gap-3 text-lg text-cheese-soft/85">
                    <span className="mt-2.5 h-2 w-2 shrink-0 bg-cheese" aria-hidden />
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </Section>
    </>
  );
}
