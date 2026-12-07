import Link from "next/link";
import { DEV_EMAIL, NAV, SITE, WEB_DEV_CHANNEL } from "@/lib/site";
import MinjunEgg from "./MinjunEgg";

export default function SiteFooter() {
  return (
    <footer className="border-t border-cheese/15 bg-ink-2/95">
      <div className="hazard-bar opacity-40" />
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 lg:grid-cols-[1.25fr_1fr]">
        <MinjunEgg />

        <div className="space-y-5 border-t border-line pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
          <nav aria-label="하단 바로가기" className="flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} className="text-muted transition hover:text-cheese">
                {item.label}
              </Link>
            ))}
          </nav>

          <div>
            <p className="text-xs font-bold text-cheese/80">웹 개발자 연락처</p>
            <a
              href={`mailto:${DEV_EMAIL}`}
              className="mt-1 inline-flex items-center gap-2 text-base font-bold text-paper underline-offset-4 transition hover:text-cheese hover:underline"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3 7l9 6 9-6" />
              </svg>
              {DEV_EMAIL}
            </a>
          </div>

          <p className="text-xs text-muted">
            © {SITE.shortName} · Design:{" "}
            <a href={WEB_DEV_CHANNEL} target="_blank" rel="noreferrer" className="font-semibold text-cheese/90 hover:text-cheese">
              판타스틱파이
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
