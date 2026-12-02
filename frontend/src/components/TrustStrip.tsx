const TECHS = ["Google Cloud", "React", "Node.js", ".NET", "Python", "OpenAI", "Docker"];

export function TrustStrip() {
  return (
    <section className="border-y border-line bg-surface py-11">
      <div className="mx-auto max-w-[1140px] px-6">
        <p className="mb-[22px] text-center text-[0.8rem] uppercase tracking-[0.1em] text-ink-soft">
          Construimos con tecnología de primer nivel
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-[14px] gap-y-3">
          {TECHS.map((t) => (
            <span
              key={t}
              className="rounded-full border border-line bg-paper px-[18px] py-[9px] font-display text-base font-bold text-ink"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
