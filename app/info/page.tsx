import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";

export const metadata: Metadata = { title: "서버 정보" };

const SPECS = [
  { label: "마크 버전", value: "1.20.4", badge: "바닐라 무모드", color: "text-grass" },
  { label: "CPU", value: "라이젠 5800X", badge: "고클럭 연산", color: "text-cheese" },
  { label: "그래픽카드", value: "1660 슈퍼", badge: "안정적 구동", color: "text-sky" },
  { label: "램", value: "128기가", badge: "대용량 메모리", color: "text-cheese" },
  { label: "사용 언어", value: "JAVA(자바), JS(자바 스크립트)", badge: "자체 개발", color: "text-paper" },
] as const;

const ROADMAP = [
  {
    step: "1단계",
    title: "서버 기본 시스템 및 무모드 컨텐츠 구축",
    status: "진행 완료 · 유지",
    note: "농사·RPG·코스튬·펫 핵심 기능과 치지직·아프리카 후원 연동 API 지원",
    example: false,
  },
  {
    step: "2단계",
    title: "[예시] 스트리머 사전 테스트 및 밸런스 점검",
    status: "예시 · 예정",
    note: "[예시] 새 시즌 일정이 확정되면 사전 테스트 기간과 참여 방법을 여기에 안내합니다.",
    example: true,
  },
  {
    step: "3단계",
    title: "[예시] 치즈서버 시즌 2 정식 오픈",
    status: "예시 · 예정",
    note: "[예시] 정식 오픈 날짜와 디스코드 입장 가이드를 업데이트할 자리입니다.",
    example: true,
  },
] as const;

export default function InfoPage() {
  return (
    <>
      <PageHero
        tag="시스템 정보"
        title="서버 정보"
        subtitle="치즈서버 구동 사양, 전용 런처 화면 및 시즌 오픈 준비 과정을 안내합니다."
        accent="cyan"
      />

      <Section className="space-y-14">
        <div className="grid items-start gap-8 lg:grid-cols-[1.25fr_1fr]">
          {/* 런처 화면 쇼케이스 */}
          <div className="hud-panel overflow-hidden p-4">
            <div className="mb-3 flex items-center justify-between gap-2 px-1">
              <span className="text-xs font-extrabold text-cheese">치즈서버 클라이언트 화면</span>
              <span className="rounded-md bg-grass/15 px-2.5 py-0.5 text-xs font-bold text-grass">
                1.20.4 지원
              </span>
            </div>
            <div className="overflow-hidden rounded-xl border border-line bg-ink">
              <Image
                src="/images/luncher.png"
                alt="치즈서버 런처 화면"
                width={966}
                height={542}
                className="h-auto w-full"
                priority
              />
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-1 text-sm text-muted">
              <span>별도 모드 설치 없이 가볍게 접속할 수 있습니다.</span>
              <Link href="/rules/" className="font-bold text-cheese hover:underline">
                접속 전 서버 규칙 보기
              </Link>
            </div>
          </div>

          {/* 시스템 사양 보드 */}
          <dl className="grid gap-3.5">
            {SPECS.map((s) => (
              <div
                key={s.label}
                className="hud-panel-soft flex items-center justify-between gap-4 px-5 py-4"
              >
                <div>
                  <dt className="text-xs font-bold text-muted">{s.label}</dt>
                  <dd className={`mt-0.5 text-lg font-extrabold ${s.color}`}>{s.value}</dd>
                </div>
                <span className="shrink-0 rounded-lg border border-line bg-ink px-2.5 py-1 text-xs font-bold text-paper/80">
                  {s.badge}
                </span>
              </div>
            ))}
          </dl>
        </div>

        {/* 시즌 오픈 일정 자리 */}
        <div>
          <span className="hud-tag">오픈 로드맵</span>
          <h2 className="mt-3 font-display text-3xl text-cheese">개발 및 오픈 준비 일정</h2>
          <p className="mt-2 text-sm text-muted">
            [예시] 표시가 붙은 일정은 새 시즌 확정에 맞춰 바로 바꾸실 수 있도록 마련한 자리입니다.
          </p>

          <ol className="mt-6 grid gap-4 md:grid-cols-3">
            {ROADMAP.map((item) => (
              <li
                key={item.step}
                className={`rounded-2xl border p-5 ${
                  item.example ? "border-line bg-ink-2/70" : "border-grass/40 bg-grass/10"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-lg text-cheese">{item.step}</span>
                  <span
                    className={`rounded-md px-2 py-0.5 text-xs font-bold ${
                      item.example ? "bg-ink-3 text-muted" : "bg-grass/20 text-grass"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
                <h3 className="mt-3 text-base font-extrabold text-paper">{item.title}</h3>
                <p className="mt-2 text-sm text-muted">{item.note}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>
    </>
  );
}
