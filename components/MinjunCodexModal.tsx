"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { MINJUN_CODEX } from "@/lib/site";
import { useMinjunCodex } from "./MinjunContext";

export default function MinjunCodexModal() {
  const { discovered, total, modalOpen, closeCodex, resetCodex } = useMinjunCodex();
  const count = discovered.length;
  const complete = count === total;
  const percent = Math.round((count / total) * 100);

  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCodex();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modalOpen, closeCodex]);

  if (!modalOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/80 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="minjun-codex-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeCodex();
      }}
    >
      <div className="hud-panel animate-pop flex max-h-[90dvh] w-full max-w-4xl flex-col overflow-hidden">
        <div className="hazard-bar shrink-0" />

        {/* 모달 상단 헤더 */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line px-6 py-5">
          <div>
            <span className="hud-tag">숨겨진 이스터에그</span>
            <h2 id="minjun-codex-title" className="mt-2 font-display text-2xl text-cheese sm:text-3xl">
              민준님 진화 도감
            </h2>
            <p className="mt-1 text-sm text-muted">
              치즈서버 8개 페이지 하단에 숨어 있는 그림판 초상화를 눌러 수집해 보세요.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="rounded-xl border border-cheese/30 bg-ink/80 px-4 py-2 text-right">
              <p className="text-xs font-semibold text-muted">수집 달성률</p>
              <p className="text-lg font-extrabold text-cheese">
                {count} / {total} <span className="text-sm font-semibold text-grass">({percent}%)</span>
              </p>
            </div>
            <button
              type="button"
              onClick={closeCodex}
              aria-label="도감 닫기"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-ink-3 text-paper transition hover:border-cheese hover:text-cheese"
            >
              ✕
            </button>
          </div>
        </div>

        {/* 진행률 바 */}
        <div className="h-1.5 w-full bg-ink-3">
          <div
            className="h-full bg-gradient-to-r from-cheese via-grass to-sky transition-all duration-500"
            style={{ width: `${percent}%` }}
          />
        </div>

        {/* 본문 */}
        <div className="flex-1 overflow-y-auto p-6">
          {complete && (
            <div className="mb-6 rounded-2xl border border-grass/50 bg-grass/10 p-5 text-center">
              <p className="font-display text-2xl text-grass">전설의 민준 도감 100% 완성!</p>
              <p className="mt-1 text-sm text-paper/90">
                치즈서버 모든 페이지를 탐험해 8단계 진화를 전부 해금하셨습니다.
              </p>
            </div>
          )}

          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {MINJUN_CODEX.map((entry) => {
              const found = discovered.includes(entry.stage);
              return (
                <li
                  key={entry.stage}
                  className={`flex flex-col overflow-hidden rounded-xl border p-4 transition ${
                    found
                      ? "border-cheese/45 bg-ink-2"
                      : "border-line bg-ink/60"
                  }`}
                >
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span
                      className={`rounded-md px-2 py-0.5 text-xs font-extrabold ${
                        found ? "bg-cheese text-ink" : "bg-ink-3 text-muted"
                      }`}
                    >
                      {entry.stage}단계
                    </span>
                    <span className="text-xs font-semibold text-muted">{entry.pageName}</span>
                  </div>

                  <div className="relative mx-auto flex aspect-square w-full max-w-[150px] items-center justify-center overflow-hidden rounded-lg border border-line bg-white/95 p-2">
                    <Image
                      src={entry.src}
                      alt={found ? `${entry.title} 초상화` : `미발견 민준님 ${entry.stage}단계 실루엣`}
                      width={150}
                      height={150}
                      className={`h-full w-full object-contain [image-rendering:pixelated] transition duration-300 ${
                        found ? "" : "brightness-0 opacity-25 blur-[1px]"
                      }`}
                    />
                    {!found && (
                      <span className="absolute inset-0 flex items-center justify-center font-display text-4xl text-ink/70">
                        ?
                      </span>
                    )}
                  </div>

                  {found ? (
                    <div className="mt-3 flex flex-1 flex-col">
                      <h3 className="text-base font-extrabold text-cheese-soft">{entry.title}</h3>
                      <p className="mt-1 font-hand text-sm text-muted">{entry.comment}</p>
                    </div>
                  ) : (
                    <div className="mt-3 flex flex-1 flex-col justify-between gap-2">
                      <div>
                        <h3 className="text-base font-bold text-muted">미발견 단계</h3>
                        <p className="mt-1 text-xs leading-relaxed text-muted/85">{entry.hint}</p>
                      </div>
                      <Link
                        href={entry.path}
                        onClick={closeCodex}
                        className="mt-2 inline-flex items-center justify-center rounded-lg border border-cheese/35 bg-cheese/10 px-3 py-1.5 text-xs font-bold text-cheese transition hover:bg-cheese hover:text-ink"
                      >
                        {entry.pageName} 화면으로 이동
                      </Link>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        {/* 모달 푸터 */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-ink/70 px-6 py-4 text-xs text-muted">
          <span>수집 기록은 현재 브라우저에 자동 저장됩니다.</span>
          <div className="flex items-center gap-3">
            {count > 0 && (
              <button
                type="button"
                onClick={resetCodex}
                className="rounded-lg border border-line px-3 py-1.5 font-semibold text-muted transition hover:border-danger/60 hover:text-danger"
              >
                도감 초기화
              </button>
            )}
            <button
              type="button"
              onClick={closeCodex}
              className="rounded-lg bg-cheese px-4 py-1.5 font-extrabold text-ink transition hover:bg-cheese-soft"
            >
              닫기
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
