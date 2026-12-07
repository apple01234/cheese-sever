import type { Metadata, Viewport } from "next";
import MinjunCodexModal from "@/components/MinjunCodexModal";
import { MinjunProvider } from "@/components/MinjunContext";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { SITE } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  // Netlify 빌드 시 URL 환경변수로 사이트 주소가 주입됩니다.
  metadataBase: new URL(process.env.URL ?? "http://localhost:3000"),
  title: {
    default: SITE.name,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.heroDesc,
  openGraph: {
    title: SITE.name,
    description: SITE.heroDesc,
    images: ["/images/cheese.png"],
    locale: "ko_KR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0d1019",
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
      <body id="top" className="flex min-h-dvh flex-col">
        <MinjunProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <MinjunCodexModal />
        </MinjunProvider>
      </body>
    </html>
  );
}
