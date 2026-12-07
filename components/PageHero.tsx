type Props = {
  tag?: string;
  title: string;
  subtitle?: React.ReactNode;
  accent?: "gold" | "emerald" | "cyan" | "rose";
};

const ACCENT_MAP = {
  gold: "from-cheese/18 via-cheese/5",
  emerald: "from-grass/18 via-grass/5",
  cyan: "from-sky/18 via-sky/5",
  rose: "from-danger/18 via-danger/5",
} as const;

export default function PageHero({ tag, title, subtitle, accent = "gold" }: Props) {
  return (
    <section className="game-grid-bg relative overflow-hidden border-b border-cheese/20 pt-28 pb-14">
      <div
        className={`pointer-events-none absolute -top-28 right-0 h-80 w-[38rem] rounded-full bg-gradient-to-br ${ACCENT_MAP[accent]} to-transparent blur-3xl`}
      />
      <div className="relative mx-auto max-w-6xl px-5">
        {tag && <span className="hud-tag animate-rise">{tag}</span>}
        <h1 className="animate-rise mt-4 font-display text-4xl leading-tight text-cheese [animation-delay:60ms] sm:text-5xl">
          {title}
        </h1>
        {subtitle && (
          <p className="animate-rise mt-4 max-w-2xl text-base text-paper/80 [animation-delay:120ms] sm:text-lg">
            {subtitle}
          </p>
        )}
      </div>
      <div className="hazard-bar absolute inset-x-0 bottom-0 opacity-35" />
    </section>
  );
}
