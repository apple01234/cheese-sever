import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";

export const metadata: Metadata = { title: "갈려나간 사람들" };

const PEOPLE = [
  {
    role: "치즈서버 총괄 · 서버 개발자",
    name: "민준님",
    tag: "JAVA · 서버 시스템",
    accent: "cheese",
    note: "농사·RPG·코스튬·펫·후원 연동 API까지 치즈서버의 모든 코어 시스템을 개발했습니다.",
    github: "https://github.com/Minjun999",
    chzzk: "https://chzzk.naver.com/bbcbfd1b6f6f5de3111eacdb8f2ea48e",
  },
  {
    role: "웹페이지 디자인 · 개발자",
    name: "판타스틱파이",
    tag: "웹 프론트엔드 · 이스터에그 원작",
    accent: "sky",
    note: "치즈서버 공식 안내 웹사이트와 전설의 민준님 그림판 8단계 이스터에그를 제작했습니다.",
    github: "https://github.com/apple01234",
    chzzk: "https://chzzk.naver.com/92f30e48095da7fd246e791084030e12",
  },
] as const;

export default function CreditsPage() {
  return (
    <>
      <PageHero
        tag="제작진 프로필"
        title="갈려나간 사람들..."
        subtitle="치즈서버와 공식 웹사이트를 만들기 위해 밤낮으로 갈려나간 개발진 명단입니다."
        accent="cyan"
      />
      <Section className="space-y-8">
        <div className="grid gap-6 md:grid-cols-2">
          {PEOPLE.map((p) => (
            <article key={p.name} className="hud-panel flex flex-col justify-between p-7 sm:p-9">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="hud-tag">{p.tag}</span>
                  <span className="text-xs font-bold text-muted">{p.role}</span>
                </div>
                <h2 className="mt-5 font-display text-4xl text-cheese sm:text-5xl">{p.name}</h2>
                <p className="mt-4 text-paper/80">{p.note}</p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3 border-t border-line pt-5">
                <a
                  href={p.chzzk}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl border border-grass/40 bg-grass/10 px-4 py-2 text-sm font-bold text-grass transition hover:bg-grass hover:text-ink"
                >
                  치지직 채널 보기
                </a>
                <a
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl border border-line bg-ink-3 px-4 py-2 text-sm font-bold text-paper transition hover:border-cheese hover:text-cheese"
                >
                  GitHub 보기
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="hud-panel-soft flex flex-wrap items-center justify-between gap-4 p-6">
          <div>
            <p className="text-sm font-extrabold text-cheese">마지막 8단계 민준님을 찾으셨나요?</p>
            <p className="mt-1 text-sm text-muted">
              이 화면 하단에 숨어 있는 최종 진화 민준님 초상화를 눌러 도감을 완성해 보세요!
            </p>
          </div>
          <Link href="/contact/" className="btn-hud">
            공식 채널 · 문의로 이동
          </Link>
        </div>
      </Section>
    </>
  );
}
