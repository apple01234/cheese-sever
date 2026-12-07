"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV, SITE } from "@/lib/site";
import { useMinjunCodex } from "./MinjunContext";

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { discovered, total, openCodex } = useMinjunCodex();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const complete = discovered.length === total;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        scrolled || open
          ? "border-b border-cheese/20 bg-ink/90 backdrop-blur-md"
          : "border-b border-transparent bg-ink/50 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link href="/" className="group flex shrink-0 items-center gap-2.5">
          <Image
            src="/images/cheese.png"
            alt=""
            width={34}
            height={32}
            className="transition-transform group-hover:-rotate-12"
            priority
          />
          <span className="font-display text-xl text-cheese">{SITE.name}</span>
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="주 메뉴">
          {NAV.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative rounded-lg px-3 py-2 text-sm font-bold transition ${
                  active
                    ? "bg-cheese text-ink"
                    : "text-paper/80 hover:bg-ink-3 hover:text-cheese"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openCodex}
            className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-extrabold transition ${
              complete
                ? "border-grass/60 bg-grass/15 text-grass hover:bg-grass hover:text-ink"
                : "border-cheese/35 bg-ink-2 text-cheese hover:border-cheese hover:bg-cheese/15"
            }`}
            aria-label={`민준님 진화 도감 열기 (${discovered.length}/${total} 수집)`}
          >
            <span
              className={`h-2 w-2 rounded-full ${complete ? "bg-grass" : "bg-cheese"}`}
              aria-hidden
            />
            <span>민준 도감</span>
            <span className="rounded bg-ink/70 px-1.5 py-0.5 text-[11px] text-paper">
              {discovered.length}/{total}
            </span>
          </button>

          <button
            type="button"
            className="rounded-lg border border-line bg-ink-2 p-2 text-cheese lg:hidden"
            aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            >
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav
          className="border-t border-line bg-ink-2/95 px-4 pb-5 pt-3 backdrop-blur-md lg:hidden"
          aria-label="모바일 메뉴"
        >
          <ul className="grid grid-cols-2 gap-2">
            {NAV.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`block rounded-xl border px-4 py-3 text-sm font-bold transition ${
                      active
                        ? "border-cheese bg-cheese text-ink"
                        : "border-line bg-ink/60 text-paper hover:border-cheese/40 hover:text-cheese"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
