import type { Metadata, Viewport } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import "./globals.css";

export const metadata: Metadata = {
  // Netlify 빌드 시 URL 환경변수로 사이트 주소가 주입됩니다.
  metadataBase: new URL(process.env.URL ?? "http://localhost:3000"),
  title: {
    default: "치즈서버2",
    template: "%s | 치즈서버2",
  },
  description:
    "농사와 RPG를 융합한 스트리머 마인크래프트 서버, 치즈서버 시즌 2를 소개합니다.",
  openGraph: {
    title: "치즈서버2",
    description: "농사와 RPG를 융합한 스트리머 마인크래프트 서버, 치즈서버 시즌 2",
    images: ["/images/cheese.png"],
    locale: "ko_KR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#120f0a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body className="flex min-h-dvh flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
