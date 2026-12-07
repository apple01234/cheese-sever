import type { Metadata } from "next";
import DonationCommandBuilder from "@/components/DonationCommandBuilder";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";

export const metadata: Metadata = { title: "게임 내 후원 시스템" };

export default function SystemPage() {
  return (
    <>
      <PageHero
        tag="방송 연동 가이드"
        title="인게임 후원 API 적용방법"
        subtitle="시청자 치즈후원을 게임 안으로! 방송 플랫폼과 닉네임·UUID를 입력해 바로 명령어를 복사하세요."
        accent="emerald"
      />
      <Section>
        <DonationCommandBuilder />
      </Section>
    </>
  );
}
