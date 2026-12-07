import type { Metadata } from "next";
import ContentsShowcase from "@/components/ContentsShowcase";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";

export const metadata: Metadata = { title: "컨텐츠" };

export default function ContentsPage() {
  return (
    <>
      <PageHero
        tag="시즌 2 컨텐츠"
        title="치즈서버2에서 즐길 수 있는 것"
        subtitle="모드를 넣지 않음으로써 사용자의 부담을 줄이고, 농사와 RPG의 재미를 꽉 채웠습니다."
        accent="emerald"
      />
      <Section>
        <ContentsShowcase />
      </Section>
    </>
  );
}
