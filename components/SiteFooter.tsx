import { DEV_EMAIL, WEB_DEV_CHANNEL } from "@/lib/site";
import MinjunEgg from "./MinjunEgg";

export default function SiteFooter() {
  return (
    <footer className="border-t border-cheese/10 bg-ink-2">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 md:grid-cols-[auto_1fr]">
        <MinjunEgg />
        <div className="space-y-4">
          <h3 className="font-display text-2xl text-cheese">웹 개발자 이메일</h3>
          <a
            href={`mailto:${DEV_EMAIL}`}
            className="inline-flex items-center gap-2 text-lg text-cheese-soft underline-offset-4 hover:text-cheese hover:underline"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="M3 7l9 6 9-6" />
            </svg>
            {DEV_EMAIL}
          </a>
          <p className="pt-6 text-sm text-cheese-soft/50">
            © 치즈서버 · Design:{" "}
            <a href={WEB_DEV_CHANNEL} target="_blank" rel="noreferrer" className="text-cheese/80 hover:text-cheese">
              판타스틱파이
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
