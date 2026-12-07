"use client";

import Image from "next/image";
import { useState } from "react";

export type FeatureItem = {
  id: string;
  title: string;
  tag: string;
  accent: "grass" | "danger" | "cheese" | "sky";
  img: { src: string; w: number; h: number };
  highlights: string[];
  lines: string[];
};

const FEATURES: FeatureItem[] = [
  {
    id: "farm",
    title: "농사",
    tag: "생활 · 계절 작물",
    accent: "grass",
    img: { src: "/images/farm.png", w: 1200, h: 720 },
    highlights: ["다양한 신규 작물", "건차 땅 보호", "계절별 재배"],
    lines: [
      "마크의 기본적인 농작물 말고도 다양한 농작물을 추가하고자 합니다.",
      "건차시스템을 사용한 땅 보호기능을 활용합니다.",
      "계절에 맞는 농작물이 있습니다.",
    ],
  },
  {
    id: "rpg",
    title: "RPG",
    tag: "전투 · 리스폰 사냥터",
    accent: "danger",
    img: { src: "/images/RPG.png", w: 497, h: 341 },
    highlights: ["고정 위치 리스폰", "편한 사냥 동선", "RPG 성장"],
    lines: [
      "마크 몬스터 스폰개념이 아닙니다.",
      "힘들게 몬스터의 서식지를 찾는 것이 아니라 NPC처럼 시간이 지나면 리스폰되게 해보고자 합니다.",
    ],
  },
  {
    id: "costume",
    title: "코스튬",
    tag: "커스터마이징 · 도파민",
    accent: "cheese",
    img: { src: "/images/cos.png", w: 1227, h: 932 },
    highlights: ["개성 있는 치장", "수집 재미", "도파민의 민족"],
    lines: [
      "심심한 캐릭터에게 멋진 옷을 입혀주세요!!",
      "근데 그냥 돈으로 산다고 안했습니다?",
      "우리가 무슨 민족? 도파민의 민족~~",
    ],
  },
  {
    id: "pet",
    title: "펫",
    tag: "동반자 · 귀여움",
    accent: "sky",
    img: { src: "/images/pet.png", w: 472, h: 382 },
    highlights: ["나만의 반려동물", "함께하는 모험", "힐링 포인트"],
    lines: ["혼자서는 심심하시죠? 나만의 반려동물을 키워보세요!", "귀여움이 지구를 지배합니다!"],
  },
];

const ACCENT_MAP = {
  grass: {
    tabActive: "border-grass bg-grass text-ink",
    badge: "border-grass/40 bg-grass/15 text-grass",
    dot: "bg-grass",
    glow: "from-grass/20",
  },
  danger: {
    tabActive: "border-danger bg-danger text-paper",
    badge: "border-danger/40 bg-danger/15 text-danger",
    dot: "bg-danger",
    glow: "from-danger/20",
  },
  cheese: {
    tabActive: "border-cheese bg-cheese text-ink",
    badge: "border-cheese/40 bg-cheese/15 text-cheese",
    dot: "bg-cheese",
    glow: "from-cheese/20",
  },
  sky: {
    tabActive: "border-sky bg-sky text-ink",
    badge: "border-sky/40 bg-sky/15 text-sky",
    dot: "bg-sky",
    glow: "from-sky/20",
  },
} as const;

export default function ContentsShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = FEATURES[activeIndex];
  const style = ACCENT_MAP[current.accent];

  const prev = () => setActiveIndex((i) => (i - 1 + FEATURES.length) % FEATURES.length);
  const next = () => setActiveIndex((i) => (i + 1) % FEATURES.length);

  return (
    <div className="space-y-12">
      {/* 서브컬처 시스템 선택 탭 */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div role="tablist" aria-label="컨텐츠 선택" className="flex flex-wrap gap-2.5">
          {FEATURES.map((f, idx) => {
            const isActive = idx === activeIndex;
            const s = ACCENT_MAP[f.accent];
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`rounded-xl border px-5 py-2.5 text-sm font-extrabold transition ${
                  isActive
                    ? s.tabActive
                    : "border-line bg-ink-2 text-paper/80 hover:border-cheese/50 hover:text-cheese"
                }`}
              >
                {f.title}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label="이전 컨텐츠"
            className="rounded-xl border border-line bg-ink-2 px-3.5 py-2 text-sm font-bold text-paper transition hover:border-cheese hover:text-cheese"
          >
            이전
          </button>
          <span className="min-w-[3.5rem] text-center text-sm font-bold text-muted">
            {activeIndex + 1} / {FEATURES.length}
          </span>
          <button
            type="button"
            onClick={next}
            aria-label="다음 컨텐츠"
            className="rounded-xl border border-line bg-ink-2 px-3.5 py-2 text-sm font-bold text-paper transition hover:border-cheese hover:text-cheese"
          >
            다음
          </button>
        </div>
      </div>

      {/* 스포트라이트 쇼케이스 */}
      <article
        key={current.id}
        role="tabpanel"
        className="hud-panel animate-pop overflow-hidden p-6 sm:p-8 lg:p-10"
      >
        <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
          <div className="relative overflow-hidden rounded-2xl border border-line bg-ink/90 p-5">
            <div
              className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${style.glow} via-transparent to-transparent`}
            />
            <Image
              src={current.img.src}
              alt={`${current.title} 미리보기`}
              width={current.img.w}
              height={current.img.h}
              className="relative mx-auto max-h-[340px] w-auto object-contain"
              priority
            />
          </div>

          <div>
            <span className={`inline-block rounded-md border px-3 py-1 text-xs font-extrabold ${style.badge}`}>
              {current.tag}
            </span>
            <h2 className="mt-4 font-display text-4xl text-cheese sm:text-5xl">{current.title}</h2>

            <ul className="mt-5 flex flex-wrap gap-2">
              {current.highlights.map((chip) => (
                <li
                  key={chip}
                  className="rounded-lg border border-line bg-ink-3/80 px-3 py-1 text-xs font-bold text-paper/90"
                >
                  #{chip}
                </li>
              ))}
            </ul>

            <ul className="mt-6 space-y-3.5">
              {current.lines.map((line) => (
                <li key={line} className="flex gap-3 text-base text-paper/90 sm:text-lg">
                  <span className={`mt-2.5 h-2.5 w-2.5 shrink-0 rotate-45 ${style.dot}`} aria-hidden />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>

      {/* 전체 컨텐츠 한눈에 보기 (스크롤 탐색용) */}
      <div>
        <h3 className="mb-5 font-display text-2xl text-paper">4대 핵심 컨텐츠 모아보기</h3>
        <div className="grid gap-5 sm:grid-cols-2">
          {FEATURES.map((f, idx) => {
            const s = ACCENT_MAP[f.accent];
            const selected = idx === activeIndex;
            return (
              <button
                key={f.id}
                type="button"
                id={f.id}
                onClick={() => setActiveIndex(idx)}
                className={`hud-panel-soft group flex flex-col gap-4 p-5 text-left transition hover:-translate-y-0.5 ${
                  selected ? "border-cheese/60 ring-1 ring-cheese/35" : "hover:border-cheese/35"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`rounded-md border px-2.5 py-0.5 text-xs font-extrabold ${s.badge}`}>
                    {f.tag}
                  </span>
                  {selected && (
                    <span className="text-xs font-extrabold text-cheese">현재 선택됨</span>
                  )}
                </div>
                <div className="flex items-center gap-4">
                  <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl border border-line bg-ink p-1.5">
                    <Image
                      src={f.img.src}
                      alt=""
                      width={f.img.w}
                      height={f.img.h}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-display text-2xl text-paper group-hover:text-cheese">{f.title}</h4>
                    <p className="mt-1 line-clamp-2 text-sm text-muted">{f.lines[0]}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
