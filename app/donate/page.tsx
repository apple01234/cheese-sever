import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import SupportersBoard from "@/components/SupportersBoard";

export const metadata: Metadata = { title: "서버 후원" };

export default function DonatePage() {
  return (
    <>
      <PageHero
        tag="명예의 전당"
        title="치즈서버 후원자분들"
        subtitle="컨텐츠들을 개발하기 위하여 투자를 받고 있습니다. 후원해 주신 모든 분들께 감사드립니다!"
        accent="gold"
      />
      <Section>
        <SupportersBoard />
      </Section>
    </>
  );
}
