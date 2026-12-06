import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";

export const metadata: Metadata = { title: "서버 정보" };

const SPECS = [
  { label: "마크 버전", value: "1.20.4", icon: "⛏️" },
  { label: "CPU", value: "라이젠 5800X", icon: "🧠" },
  { label: "그래픽카드", value: "1660 슈퍼", icon: "🎮" },
  { label: "램", value: "128기가", icon: "💾" },
  { label: "사용 언어", value: "JAVA(자바), JS(자바 스크립트)", icon: "☕" },
];

export default function InfoPage() {
  return (
    <>
      <PageHero eyebrow="SERVER INFO" title="서버 정보" subtitle="서버 사양 및 서버 개발 과정" />
      <Section className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
        <div className="card overflow-hidden p-2">
          <Image
            src="/images/luncher.png"
            alt="치즈서버 런처 화면"
            width={966}
            height={542}
            className="h-auto w-full rounded-xl"
          />
        </div>
        <dl className="grid gap-4 self-start">
          {SPECS.map((s) => (
            <div key={s.label} className="card flex items-center gap-4 px-6 py-5">
              <span className="text-3xl" aria-hidden>{s.icon}</span>
              <div>
                <dt className="text-sm font-semibold text-cheese/60">{s.label}</dt>
                <dd className="text-xl font-bold text-cheese-soft">{s.value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </Section>
    </>
  );
}
