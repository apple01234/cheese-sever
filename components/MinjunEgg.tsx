"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { MINJUN_BY_PATH, MINJUN_CODEX } from "@/lib/site";
import { useMinjunCodex } from "./MinjunContext";

/** 페이지마다 점점 쌔지는 민준님 그림판 이스터에그 (클릭 시 도감에 등록) */
export default function MinjunEgg() {
  const pathname = usePathname();
  const key = pathname.endsWith("/") ? pathname : `${pathname}/`;
  const stage = MINJUN_BY_PATH[pathname] ?? MINJUN_BY_PATH[key] ?? 1;
  const entry = MINJUN_CODEX.find((m) => m.stage === stage) ?? MINJUN_CODEX[0];

  const { discovered, total, discover, openCodex } = useMinjunCodex();
  const isCollected = discovered.includes(stage);
  const [justFound, setJustFound] = useState(false);

  const handleClick = () => {
    const added = discover(stage);
    if (added) {
      setJustFound(true);
      setTimeout(() => setJustFound(false), 2600);
    } else {
      openCodex();
    }
  };

  return (
    <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-center sm:gap-5">
      <button
        type="button"
        onClick={handleClick}
        className="group relative shrink-0 text-left focus-visible:outline-none"
        aria-label={`민준님 그림판 초상화 ${stage}단계 ${isCollected ? "도감 열기" : "수집하기"}`}
      >
        <div
          className={`pixel-border relative overflow-hidden rounded-md bg-white transition-transform duration-300 group-hover:-rotate-2 group-hover:scale-105 ${
            justFound ? "ring-4 ring-grass" : ""
          }`}
        >
          <Image
            src={entry.src}
            alt={`민준님 그림판 초상화 ${stage}단계`}
            width={136}
            height={136}
            className="h-32 w-32 object-contain [image-rendering:pixelated] sm:h-36 sm:w-36"
          />
          {justFound && (
            <span className="animate-pop absolute inset-x-1 bottom-1 rounded bg-grass px-2 py-0.5 text-center text-xs font-extrabold text-ink shadow">
              도감 등록 완료!
            </span>
          )}
        </div>
        <span
          className={`absolute -top-2.5 -right-2.5 rounded-md px-2 py-0.5 text-xs font-extrabold shadow ${
            isCollected ? "bg-grass text-ink" : "bg-cheese text-ink"
          }`}
        >
          {isCollected ? `발견 ${stage}/8` : "클릭!"}
        </span>
      </button>

      <div className="text-center sm:text-left">
        <p className="text-xs font-bold text-cheese/80">숨겨진 이스터에그 · {stage} / {total}단계</p>
        <p className="mt-1 font-hand text-lg text-paper">
          {isCollected ? entry.title : "이 페이지의 민준님을 발견해 보세요"}
        </p>
        <p className="mt-1 text-xs text-muted">
          {isCollected
            ? `${entry.comment} (현재 ${discovered.length}/${total} 수집)`
            : "초상화를 클릭하면 민준님 진화 도감에 등록됩니다."}
        </p>
        <button
          type="button"
          onClick={openCodex}
          className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-cheese/35 bg-cheese/10 px-3 py-1.5 text-xs font-bold text-cheese transition hover:bg-cheese hover:text-ink"
        >
          진화 도감 열기 ({discovered.length}/{total})
        </button>
      </div>
    </div>
  );
}
