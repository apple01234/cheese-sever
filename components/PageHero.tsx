type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: React.ReactNode;
};

export default function PageHero({ eyebrow, title, subtitle }: Props) {
  return (
    <section className="cheese-holes relative overflow-hidden border-b border-cheese/10 pt-32 pb-16">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[48rem] -translate-x-1/2 rounded-full bg-cheese/10 blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-5">
        {eyebrow && (
          <p className="animate-rise mb-3 text-sm font-bold tracking-widest text-cheese/70">{eyebrow}</p>
        )}
        <h1 className="animate-rise font-display text-4xl leading-tight text-cheese [animation-delay:80ms] sm:text-5xl md:text-6xl">
          {title}
        </h1>
        {subtitle && (
          <p className="animate-rise mt-5 max-w-2xl text-lg text-cheese-soft/75 [animation-delay:160ms]">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
