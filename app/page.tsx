import Link from "next/link";
import HeroCanvas from "@/components/hero/HeroCanvas";
import Section from "@/components/Section";
import { SECTIONS } from "@/lib/site";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="cheese-holes relative isolate overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_70%_40%,rgb(255_201_60/0.18),transparent_60%)]" />
        <div className="mx-auto grid min-h-[100svh] max-w-6xl items-center gap-6 px-5 pt-24 pb-12 lg:grid-cols-[1.05fr_1fr]">
          <div className="order-2 lg:order-1">
            <p className="animate-rise mb-4 inline-flex items-center gap-2 rounded-full border border-cheese/30 bg-cheese/5 px-4 py-1.5 text-sm font-semibold text-cheese">
              <span className="h-2 w-2 animate-pulse rounded-full bg-grass" />
              치즈서버 시즌 2 준비중
            </p>
            <h1 className="animate-rise font-display text-[2.6rem] leading-[1.15] text-cheese [animation-delay:80ms] sm:text-6xl xl:text-7xl">
              치즈서버에
              <br />
              오신것을 <span className="whitespace-nowrap">환영합니다.</span>
            </h1>
            <p className="animate-rise mt-6 max-w-xl text-lg leading-relaxed text-cheese-soft/80 [animation-delay:160ms] md:text-xl">
              RPG를 위주로 한 치즈서버 시즌 1이 끝난뒤 아쉽고 부족한 부분이 있었기에{" "}
              <strong className="text-cheese">농사와 RPG를 융합한 치즈서버 시즌 2</strong>를 준비했습니다!
            </p>
            <div className="animate-rise mt-9 flex flex-wrap gap-3 [animation-delay:240ms]">
              <a href="#about" className="btn">
                치즈서버에 대하여
                <span aria-hidden>↓</span>
              </a>
              <Link href="/contents/" className="btn-ghost">
                2기 컨텐츠 보기
              </Link>
            </div>
          </div>
          <div className="order-1 h-[42svh] min-h-72 lg:order-2 lg:h-[70svh]">
            <HeroCanvas />
          </div>
        </div>
      </section>

      {/* 메뉴 타일 */}
      <Section id="about" className="scroll-mt-16">
        <header className="mb-12">
          <p className="mb-2 text-sm font-bold tracking-widest text-cheese/60">ABOUT</p>
          <h2 className="font-display text-4xl text-cheese md:text-5xl">치즈서버에 대하여</h2>
        </header>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SECTIONS.map((s, i) => (
            <li key={s.href}>
              <Link
                href={s.href}
                className="card group relative flex h-full flex-col overflow-hidden p-7 transition duration-300 hover:-translate-y-1 hover:border-cheese/50 hover:shadow-[0_20px_60px_-20px_rgba(255,201,60,0.35)]"
              >
                <span className="pointer-events-none absolute -right-6 -bottom-8 text-[8rem] leading-none opacity-10 transition duration-500 group-hover:scale-110 group-hover:opacity-25">
                  {s.emoji}
                </span>
                <span className="mb-6 font-mono text-sm text-cheese/50">0{i + 1}</span>
                <h3 className="font-display text-2xl text-cheese">{s.title}</h3>
                <p className="mt-2 flex-1 text-cheese-soft/70">{s.desc}</p>
                <span className="mt-6 inline-flex items-center gap-1 text-sm font-bold text-cheese transition-transform group-hover:translate-x-1">
                  자세히 보기 →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* 민준님 TMI */}
      <Section className="pt-0 md:pt-0">
        <div className="card relative overflow-hidden p-8 md:p-12">
          <div className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-cheese/10 blur-2xl" />
          <h2 className="font-display text-3xl text-cheese md:text-4xl">민준님에 대하여...</h2>
          <p className="mt-6 text-sm font-bold tracking-widest text-cheese/60">TMI</p>
          <ol className="mt-3 space-y-3 text-lg text-cheese-soft/85 md:text-xl">
            <li>1. 중3이시다... 그말은 즉 천재(?) 이시라는 소리이다.</li>
            <li>2. 3D 멀미가 심하시다...</li>
          </ol>
          <a href="#top" className="btn-ghost mt-10">
            맨 위로... <span aria-hidden>↑</span>
          </a>
        </div>
      </Section>
    </>
  );
}
