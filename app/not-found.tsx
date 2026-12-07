import Link from "next/link";
import Section from "@/components/Section";

export default function NotFound() {
  return (
    <Section className="flex min-h-[70svh] flex-col items-center justify-center pt-28 text-center">
      <div className="hud-panel max-w-lg p-10">
        <span className="hud-tag">경로 안내</span>
        <h1 className="mt-4 font-display text-5xl text-cheese">페이지를 찾을 수 없어요</h1>
        <p className="mt-3 text-paper/80">
          주소가 바뀌었거나 없는 화면입니다. 치즈서버 홈으로 돌아가 다시 탐색해 주세요.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href="/" className="btn-game">
            홈으로 돌아가기
          </Link>
          <Link href="/contents/" className="btn-hud">
            컨텐츠 보기
          </Link>
        </div>
      </div>
    </Section>
  );
}
