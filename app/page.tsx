import Link from "next/link";
import HeroCanvas from "@/components/hero/HeroCanvas";
import Section from "@/components/Section";
import { SEASON_NOTICES, SECTIONS, SITE } from "@/lib/site";

const ACCENT_STYLES = {
  gold: {
    bar: "bg-cheese",
    tag: "text-cheese border-cheese/30 bg-cheese/10",
    hover: "hover:border-cheese/60",
  },
  emerald: {
    bar: "bg-grass",
    tag: "text-grass border-grass/30 bg-grass/10",
    hover: "hover:border-grass/60",
  },
  cyan: {
    bar: "bg-sky",
    tag: "text-sky border-sky/30 bg-sky/10",
    hover: "hover:border-sky/60",
  },
  rose: {
    bar: "bg-danger",
    tag: "text-danger border-danger/30 bg-danger/10",
    hover: "hover:border-danger/60",
  },
} as const;

export default function Home() {
  return (
    <>
      {/* 서브컬처 게임 키비주얼 히어로 */}
      <section className="game-grid-bg relative isolate overflow-hidden border-b border-cheese/20">
        <div className="pointer-events-none absolute -top-24 left-1/3 h-[28rem] w-[42rem] -translate-x-1/2 rounded-full bg-cheese/12 blur-3xl" />
        <div className="pointer-events-none absolute right-0 bottom-0 h-80 w-[30rem] rounded-full bg-grass/10 blur-3xl" />

        <div className="mx-auto grid min-h-[calc(100svh-1rem)] max-w-6xl items-center gap-8 px-5 pt-24 pb-14 lg:grid-cols-[1.08fr_1fr]">
          <div className="order-2 lg:order-1">
            <div className="animate-rise inline-flex items-center gap-2.5 rounded-lg border border-grass/40 bg-grass/10 px-3.5 py-1.5 text-sm font-bold text-grass">
              <span className="h-2 w-2 animate-pulse rounded-full bg-grass" />
              <span>{SITE.seasonBadge}</span>
            </div>

            <h1 className="animate-rise mt-5 font-display text-[2.6rem] leading-[1.12] text-paper [animation-delay:70ms] sm:text-6xl">
              <span className="block text-cheese">{SITE.heroTitleTop}</span>
              <span className="block">{SITE.heroTitleBottom}</span>
            </h1>

            <p className="animate-rise mt-5 max-w-xl text-base leading-relaxed text-paper/80 [animation-delay:130ms] sm:text-lg">
              {SITE.heroDesc}
            </p>

            {/* 핵심 3종 스테이터스 바 */}
            <dl className="animate-rise mt-7 grid max-w-lg grid-cols-3 gap-2.5 sm:gap-3 [animation-delay:180ms]">
              <div className="rounded-xl border border-line bg-ink-2/90 px-3 py-3 sm:px-3.5">
                <dt className="text-xs font-semibold text-muted">버전</dt>
                <dd className="mt-0.5 whitespace-nowrap text-sm font-extrabold text-cheese sm:text-base">{SITE.version}</dd>
              </div>
              <div className="rounded-xl border border-line bg-ink-2/90 px-3 py-3 sm:px-3.5">
                <dt className="text-xs font-semibold text-muted">접속 방식</dt>
                <dd className="mt-0.5 whitespace-nowrap text-sm font-extrabold text-grass sm:text-base">{SITE.modeLabel}</dd>
              </div>
              <div className="rounded-xl border border-line bg-ink-2/90 px-3 py-3 sm:px-3.5">
                <dt className="text-xs font-semibold text-muted">핵심 장르</dt>
                <dd className="mt-0.5 whitespace-nowrap text-sm font-extrabold text-sky sm:text-base">{SITE.genreLabel}</dd>
              </div>
            </dl>

            <div className="animate-rise mt-8 flex flex-wrap gap-3 [animation-delay:230ms]">
              <Link href="/contents/" className="btn-game">
                2기 컨텐츠 보기
              </Link>
              <Link href="/system/" className="btn-hud">
                후원 명령어 만들기
              </Link>
              <a href="#world-guide" className="btn-hud">
                전체 안내 보기
              </a>
            </div>
          </div>

          {/* 3D 치즈 인터랙티브 스테이지 */}
          <div className="order-1 lg:order-2">
            <div className="hud-panel relative h-[38svh] min-h-[290px] w-full overflow-hidden lg:h-[62svh] lg:max-h-[540px]">
              {/* HUD 코너 표시 */}
              <div className="pointer-events-none absolute top-4 left-4 z-10 flex items-center gap-2">
                <span className="hud-tag">치즈서버 시즌 2</span>
              </div>
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_55%_45%,rgb(255_208_44/0.16),transparent_62%)]" />
              <HeroCanvas />
            </div>
          </div>
        </div>

        <div className="hazard-bar opacity-40" />
      </section>

      {/* 시즌 소식 & 일정 보드 */}
      <Section className="pb-6 md:pb-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="hud-tag">시즌 2 브리핑</span>
            <h2 className="mt-3 font-display text-3xl text-paper sm:text-4xl">공지 및 오픈 준비 소식</h2>
          </div>
          <Link href="/info/" className="text-sm font-bold text-cheese transition hover:text-cheese-soft">
            서버 사양 자세히 보기
          </Link>
        </div>

        <ul className="mt-7 grid gap-4 md:grid-cols-3">
          {SEASON_NOTICES.map((notice) => (
            <li
              key={notice.title}
              className={`rounded-2xl border p-5 ${
                notice.isExample
                  ? "border-line bg-ink-2/70"
                  : "border-grass/40 bg-gradient-to-br from-grass/10 to-ink-2"
              }`}
            >
              <span
                className={`inline-block rounded-md px-2.5 py-0.5 text-xs font-extrabold ${
                  notice.isExample
                    ? "bg-ink-3 text-muted"
                    : "bg-grass/20 text-grass"
                }`}
              >
                {notice.tag}
              </span>
              <h3 className="mt-3 text-base font-extrabold text-paper">{notice.title}</h3>
              <p className="mt-2 text-sm text-muted">{notice.detail}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* 월드 가이드 (6개 핵심 메뉴 챕터 허브) */}
      <Section id="world-guide" className="scroll-mt-20">
        <div className="mb-10">
          <span className="hud-tag">치즈서버 안내서</span>
          <h2 className="mt-3 font-display text-3xl text-cheese sm:text-4xl">치즈서버에 대하여</h2>
          <p className="mt-2 max-w-xl text-paper/75">
            서버 접속 전 꼭 확인해야 할 2기 컨텐츠, 규칙, 후원 연동 가이드까지 한곳에 정리했습니다.
          </p>
        </div>

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SECTIONS.map((s) => {
            const style = ACCENT_STYLES[s.accent];
            return (
              <li key={s.href}>
                <Link
                  href={s.href}
                  className={`hud-panel group flex h-full flex-col overflow-hidden p-6 transition duration-200 hover:-translate-y-1 ${style.hover}`}
                >
                  <div className={`absolute top-0 left-0 h-full w-1 ${style.bar}`} aria-hidden />
                  <span className={`self-start rounded-md border px-2.5 py-0.5 text-xs font-extrabold ${style.tag}`}>
                    {s.tag}
                  </span>
                  <h3 className="mt-5 font-display text-2xl text-paper transition group-hover:text-cheese">
                    {s.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{s.desc}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-extrabold text-cheese">
                    화면 이동
                    <span className="transition-transform group-hover:translate-x-1" aria-hidden>›</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>

      {/* 민준님 비밀 파일 (TMI + 이스터에그 유도) */}
      <Section className="pt-0 md:pt-0">
        <div className="hud-panel overflow-hidden p-7 sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_auto]">
            <div>
              <span className="hud-tag">개발자 비밀 기록</span>
              <h2 className="mt-3 font-display text-3xl text-cheese sm:text-4xl">민준님에 대하여...</h2>
              <ol className="mt-5 space-y-3 text-base text-paper/90 sm:text-lg">
                <li className="flex gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-cheese font-bold text-ink">
                    1
                  </span>
                  <span>중3이시다... 그말은 즉 천재(?) 이시라는 소리이다.</span>
                </li>
                <li className="flex gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-cheese font-bold text-ink">
                    2
                  </span>
                  <span>3D 멀미가 심하시다...</span>
                </li>
              </ol>
              <p className="mt-5 text-sm text-muted">
                팁: 각 페이지 하단에 숨어 있는 민준님 그림판 초상화를 눌러 8단계 진화 도감을 완성해 보세요!
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:flex-col">
              <Link href="/credits/" className="btn-game">
                갈려나간 사람들 보기
              </Link>
              <a href="#top" className="btn-hud">
                맨 위로 이동
              </a>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
