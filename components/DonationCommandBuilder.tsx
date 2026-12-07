"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import CopyCommand from "./CopyCommand";

type PlatformId = "chzzk" | "afreeca";

const PLATFORM_STORAGE_KEY = "cheese-donation-platform-v1";

const PLATFORMS: Record<
  PlatformId,
  {
    id: PlatformId;
    name: string;
    cmdName: string;
    accentBadge: string;
    tabActive: string;
    uuidLabel: string;
    uuidPlaceholder: string;
    sampleNick: string;
    sampleUuid: string;
    img: { src: string; w: number; h: number };
    formatNote: string;
    example: string;
  }
> = {
  chzzk: {
    id: "chzzk",
    name: "치지직",
    cmdName: "치지직",
    accentBadge: "border-grass/40 bg-grass/15 text-grass",
    tabActive: "border-grass bg-grass text-ink",
    uuidLabel: "치지직 채널 UUID",
    uuidPlaceholder: "예: bbcbfd1b6f6f5de3111eacdb8f2ea48e",
    sampleNick: "KIMMINCHUN",
    sampleUuid: "bbcbfd1b6f6f5de3111eacdb8f2ea48e",
    img: { src: "/images/ex.png", w: 758, h: 118 },
    formatNote: "/후원연동 추가 마크닉네임 치지직 UUID",
    example: "/후원연동 추가 치지직 KIMMINCHUN bbcbfd1b6f6f5de3111eacdb8f2ea48e",
  },
  afreeca: {
    id: "afreeca",
    name: "아프리카",
    cmdName: "아프리카",
    accentBadge: "border-sky/40 bg-sky/15 text-sky",
    tabActive: "border-sky bg-sky text-ink",
    uuidLabel: "아프리카 아이디(UUID)",
    uuidPlaceholder: "예: minjun99",
    sampleNick: "KIMMINCHUN",
    sampleUuid: "minjun99",
    img: { src: "/images/ex2.png", w: 493, h: 113 },
    formatNote: "/후원연동 추가 마크닉네임 아프리카 UUID",
    example: "/후원연동 추가 아프리카 KIMMINCHUN minjun99",
  },
};

export default function DonationCommandBuilder() {
  const [platform, setPlatform] = useState<PlatformId>("chzzk");
  const [nickname, setNickname] = useState("");
  const [uuid, setUuid] = useState("");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(PLATFORM_STORAGE_KEY);
      if (saved === "chzzk" || saved === "afreeca") {
        setPlatform(saved);
      }
    } catch {
      /* 무시 */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(PLATFORM_STORAGE_KEY, platform);
    } catch {
      /* 무시 */
    }
  }, [platform, hydrated]);

  const current = PLATFORMS[platform];
  const cleanNick = nickname.trim().replace(/\s+/g, "");
  const cleanUuid = uuid.trim().replace(/\s+/g, "");
  const isComplete = cleanNick.length > 0 && cleanUuid.length > 0;

  const generatedCommand = isComplete
    ? `/후원연동 추가 ${current.cmdName} ${cleanNick} ${cleanUuid}`
    : current.example;

  const fillExample = () => {
    setNickname(current.sampleNick);
    setUuid(current.sampleUuid);
  };

  const clearInputs = () => {
    setNickname("");
    setUuid("");
  };

  return (
    <div className="space-y-12">
      {/* 인터랙티브 명령어 생성기 */}
      <div className="hud-panel overflow-hidden p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
          <div>
            <span className="hud-tag">실시간 명령어 생성기</span>
            <h2 className="mt-2 font-display text-2xl text-cheese sm:text-3xl">
              내 후원 연동 명령어 바로 만들기
            </h2>
            <p className="mt-1 text-sm text-muted">
              방송 플랫폼을 선택하고 마인크래프트 닉네임과 UUID를 입력하면 복사 가능한 명령어가 자동 완성됩니다.
            </p>
          </div>

          <div className="flex gap-2" role="tablist" aria-label="방송 플랫폼 선택">
            {(["chzzk", "afreeca"] as const).map((id) => {
              const p = PLATFORMS[id];
              const active = platform === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setPlatform(id)}
                  className={`rounded-xl border px-5 py-2.5 text-sm font-extrabold transition ${
                    active
                      ? p.tabActive
                      : "border-line bg-ink text-paper/80 hover:border-cheese/45 hover:text-cheese"
                  }`}
                >
                  {p.name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_1.15fr]">
          {/* 입력 폼 */}
          <div className="space-y-5">
            <div>
              <label htmlFor="mc-nickname" className="mb-1.5 block text-sm font-bold text-paper">
                마인크래프트 닉네임 <span className="text-cheese">*</span>
              </label>
              <input
                id="mc-nickname"
                type="text"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                placeholder={`예: ${current.sampleNick}`}
                className="w-full rounded-xl border border-line bg-ink px-4 py-3 text-sm text-paper placeholder:text-muted/60 focus:border-cheese focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="platform-uuid" className="mb-1.5 block text-sm font-bold text-paper">
                {current.uuidLabel} <span className="text-cheese">*</span>
              </label>
              <input
                id="platform-uuid"
                type="text"
                value={uuid}
                onChange={(e) => setUuid(e.target.value)}
                placeholder={current.uuidPlaceholder}
                className="w-full rounded-xl border border-line bg-ink px-4 py-3 font-mono text-sm text-paper placeholder:font-sans placeholder:text-muted/60 focus:border-cheese focus:outline-none"
              />
              <p className="mt-1.5 text-xs text-muted">
                채널 주소 끝부분의 값을 공백 없이 붙여넣어 주세요.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                type="button"
                onClick={fillExample}
                className="rounded-xl border border-cheese/40 bg-cheese/10 px-4 py-2 text-xs font-extrabold text-cheese transition hover:bg-cheese hover:text-ink"
              >
                예시 값 채우기
              </button>
              {(nickname || uuid) && (
                <button
                  type="button"
                  onClick={clearInputs}
                  className="rounded-xl border border-line bg-ink px-4 py-2 text-xs font-bold text-muted transition hover:border-paper/40 hover:text-paper"
                >
                  입력 지우기
                </button>
              )}
            </div>
          </div>

          {/* 완성 결과 & UUID 위치 안내 */}
          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-line bg-ink-2/90 p-5">
            <div>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-muted">게임 내 채팅창에 붙여넣을 명령어</span>
                <span
                  className={`rounded-md border px-2.5 py-0.5 text-xs font-extrabold ${
                    isComplete
                      ? "border-grass/50 bg-grass/15 text-grass"
                      : "border-cheese/40 bg-cheese/10 text-cheese"
                  }`}
                >
                  {isComplete ? "완성된 명령어" : "예시 미리보기"}
                </span>
              </div>

              <CopyCommand
                command={generatedCommand}
                label={isComplete ? "명령어 복사" : "예시 복사"}
              />

              {!isComplete && (
                <p className="mt-2.5 text-xs text-cheese-soft/80">
                  {!cleanNick && !cleanUuid
                    ? "닉네임과 UUID를 입력하면 나만의 연동 명령어로 자동 변경됩니다."
                    : !cleanNick
                      ? "마인크래프트 닉네임을 입력해 주세요."
                      : `${current.uuidLabel}를 입력해 주세요.`}
                </p>
              )}
            </div>

            <div>
              <p className="mb-2 text-xs font-bold text-muted">{current.name} UUID 확인 위치</p>
              <div className="overflow-hidden rounded-xl border border-line bg-white/5 p-3">
                <Image
                  src={current.img.src}
                  alt={`${current.name} UUID 확인 위치`}
                  width={current.img.w}
                  height={current.img.h}
                  className="h-auto w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 플랫폼별 전체 가이드 레퍼런스 */}
      <div>
        <h2 className="mb-5 font-display text-2xl text-paper sm:text-3xl">플랫폼별 원본 안내</h2>
        <div className="grid gap-6 lg:grid-cols-2">
          {(["chzzk", "afreeca"] as const).map((id, idx) => {
            const p = PLATFORMS[id];
            return (
              <article key={p.id} className="hud-panel-soft flex flex-col gap-5 p-6">
                <header className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-cheese font-extrabold text-ink">
                      {idx + 1}
                    </span>
                    <h3 className="font-display text-2xl text-cheese">{p.name} API 적용 방법</h3>
                  </div>
                  <span className={`rounded-md border px-2.5 py-0.5 text-xs font-extrabold ${p.accentBadge}`}>
                    {p.name}
                  </span>
                </header>

                <div className="overflow-hidden rounded-xl border border-line bg-white/5 p-3">
                  <Image
                    src={p.img.src}
                    alt={`${p.name} UUID 확인 위치`}
                    width={p.img.w}
                    height={p.img.h}
                    className="h-auto w-full"
                  />
                </div>

                <div className="space-y-3">
                  <div>
                    <p className="mb-1.5 text-xs font-bold text-muted">명령어 형식</p>
                    <CopyCommand command={p.formatNote} />
                  </div>
                  <div>
                    <p className="mb-1.5 text-xs font-bold text-muted">적용 예시</p>
                    <CopyCommand command={p.example} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
