import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import { DEV_EMAIL } from "@/lib/site";

export const metadata: Metadata = { title: "문의" };

const LINKS = [
  {
    label: "민준님 채널",
    desc: "치즈서버 개발자 민준님 치지직 공식 채널",
    href: "https://chzzk.naver.com/bbcbfd1b6f6f5de3111eacdb8f2ea48e",
    kind: "chzzk",
  },
  {
    label: "웹개발자 채널",
    desc: "웹사이트 제작자 판타스틱파이 치지직 채널",
    href: "https://chzzk.naver.com/92f30e48095da7fd246e791084030e12",
    kind: "chzzk",
  },
  {
    label: "민준님 GITHUB",
    desc: "서버 개발자 GitHub 프로필",
    href: "https://github.com/Minjun999",
    kind: "github",
  },
  {
    label: "웹개발자 GITHUB",
    desc: "웹사이트 개발자 GitHub 프로필",
    href: "https://github.com/apple01234",
    kind: "github",
  },
] as const;

function Icon({ kind }: { kind: "github" | "chzzk" }) {
  if (kind === "github") {
    return (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z" />
      </svg>
    );
  }
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <rect x="2" y="5" width="20" height="14" rx="3" />
      <path d="M10 9l5 3-5 3z" fill="currentColor" />
    </svg>
  );
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        tag="공식 채널 · 문의"
        title="문의"
        subtitle="궁금한 점이나 웹 관련 연락은 아래 채널과 이메일로 전달해 주세요."
        accent="emerald"
      />
      <Section className="space-y-8">
        <div className="rounded-2xl border border-cheese/35 bg-cheese/10 p-5 text-sm text-paper/90">
          <p className="font-extrabold text-cheese">서버 내 버그 · 인게임 문의 안내</p>
          <p className="mt-1">
            서버 규칙에 따라 게임 내 버그 및 모든 문제·문의사항은 스크린샷과 함께 디스코드{" "}
            <strong className="text-cheese-soft">📣ㅣ고객센터</strong> 채널로 접수해 주세요. 운영자 및 관리자는
            채팅·개인 호출에 응하지 않습니다.{" "}
            <Link href="/rules/" className="font-bold text-cheese underline underline-offset-4">
              서버 규칙 확인하기
            </Link>
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {LINKS.map((l) => {
            const isChzzk = l.kind === "chzzk";
            return (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className={`hud-panel group flex items-center gap-5 p-6 transition hover:-translate-y-1 ${
                  isChzzk ? "hover:border-grass/60" : "hover:border-cheese/60"
                }`}
              >
                <span
                  className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl transition ${
                    isChzzk
                      ? "bg-grass/15 text-grass group-hover:bg-grass group-hover:text-ink"
                      : "bg-cheese/15 text-cheese group-hover:bg-cheese group-hover:text-ink"
                  }`}
                >
                  <Icon kind={l.kind} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-2xl text-paper group-hover:text-cheese">
                    {l.label}
                  </span>
                  <span className="mt-0.5 block text-sm text-muted">{l.desc}</span>
                  <span className="mt-1 block truncate text-xs text-muted/75">
                    {l.href.replace("https://", "")}
                  </span>
                </span>
                <span
                  className="text-lg font-bold text-cheese transition-transform group-hover:translate-x-1"
                  aria-hidden
                >
                  ↗
                </span>
              </a>
            );
          })}
        </div>

        <div className="hud-panel-soft flex flex-wrap items-center justify-between gap-4 p-6">
          <div>
            <p className="text-xs font-bold text-cheese">웹사이트 문의 이메일</p>
            <p className="mt-1 text-lg font-extrabold text-paper">{DEV_EMAIL}</p>
          </div>
          <a href={`mailto:${DEV_EMAIL}`} className="btn-game">
            이메일 보내기
          </a>
        </div>
      </Section>
    </>
  );
}
