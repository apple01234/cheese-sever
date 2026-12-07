import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import RulesBrowser from "@/components/RulesBrowser";
import Section from "@/components/Section";

export const metadata: Metadata = { title: "서버 규칙" };

export default function RulesPage() {
  return (
    <>
      <PageHero
        tag="필독 이용 수칙"
        title="치즈서버 규칙"
        subtitle="치즈서버 및 디스코드에서 지켜야 할 규칙입니다. 키워드나 제재 수위로 원하는 규정을 바로 찾아보세요."
        accent="rose"
      />
      <Section>
        <RulesBrowser />
      </Section>
    </>
  );
}
