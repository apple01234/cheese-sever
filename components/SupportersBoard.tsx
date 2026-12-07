"use client";

import Image from "next/image";
import { useState } from "react";

const SUPPORTERS = [
  "루옌님",
  "히베오님",
  "이임님",
  "구름이달수님",
  "반토님",
  "메리님",
  "리묘님",
  "리온님",
  "제니님",
  "붉여우님",
  "라뚜님",
  "윤냥님",
  "올리버유님",
  "눈룽지",
  "마제룬님",
  "코코님",
  "라옹잉님",
] as const;

export default function SupportersBoard() {
  const [query, setQuery] = useState("");
  const trimmed = query.trim().toLowerCase();
  const filtered = trimmed
    ? SUPPORTERS.filter((name) => name.toLowerCase().includes(trimmed))
    : SUPPORTERS;

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[0.95fr_1.35fr]">
      {/* 후원 안내 카드 */}
      <div className="hud-panel overflow-hidden p-4">
        <div className="mb-3 flex items-center justify-between px-1">
          <span className="text-xs font-extrabold text-cheese">치즈서버 후원 안내</span>
          <span className="rounded-md bg-cheese/15 px-2.5 py-0.5 text-xs font-bold text-cheese">
            총 {SUPPORTERS.length}명 감사드립니다
          </span>
        </div>
        <div className="overflow-hidden rounded-xl border border-line bg-ink">
          <Image
            src="/images/donate.png"
            alt="치즈서버 후원 안내"
            width={583}
            height={360}
            className="h-auto w-full"
            priority
          />
        </div>
        <p className="mt-4 px-1 text-sm text-muted">
          치즈서버 2기의 다양한 컨텐츠와 서버 운영을 위해 힘을 보태 주신 모든 후원자분께 진심으로 감사드립니다.
        </p>
      </div>

      {/* 명예의 전당 보드 */}
      <div className="space-y-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl text-paper sm:text-3xl">명예의 전당</h2>
            <p className="mt-1 text-sm text-muted">
              현재 {filtered.length}명 표시 중 (전체 {SUPPORTERS.length}명)
            </p>
          </div>
          <div className="w-full sm:w-64">
            <label htmlFor="supporter-search" className="mb-1.5 block text-xs font-bold text-muted">
              후원자 닉네임 찾기
            </label>
            <input
              id="supporter-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="예: 루옌님"
              className="w-full rounded-xl border border-line bg-ink-2 px-4 py-2.5 text-sm text-paper placeholder:text-muted/60 focus:border-cheese focus:outline-none"
            />
          </div>
        </div>

        {filtered.length > 0 ? (
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {filtered.map((name) => (
              <li
                key={name}
                className="hud-panel-soft flex items-center gap-3 px-4 py-3.5 transition hover:border-cheese/60 hover:bg-ink-3/70"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cheese/15 text-sm font-extrabold text-cheese">
                  ★
                </span>
                <span className="truncate font-bold text-paper">{name}</span>
              </li>
            ))}
          </ul>
        ) : (
          <div className="rounded-2xl border border-line bg-ink-2/70 p-8 text-center">
            <p className="font-bold text-paper">‘{query}’와 일치하는 후원자 이름이 없어요.</p>
            <button
              type="button"
              onClick={() => setQuery("")}
              className="mt-4 rounded-xl bg-cheese px-4 py-2 text-sm font-extrabold text-ink transition hover:bg-cheese-soft"
            >
              검색 초기화
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
