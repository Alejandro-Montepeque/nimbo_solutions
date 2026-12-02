const ITEMS = [
  { big: "💬", title: "Un equipo, no un ticket", body: "Hablas directo con quien construye. Cercanía real en cada etapa del proyecto." },
  { big: "⚡", title: "Entregas ágiles", body: "Avanzamos por partes y ves resultados pronto, sin esperar meses a ciegas." },
  { big: "$", title: "Precio claro en USD", body: "Cotizaciones en dólares, transparentes y sin sorpresas. Sabes cuánto pagas y por qué." },
  { big: "∞", title: "Pensado a futuro", body: "Construimos con buenas bases para que tu producto crezca contigo." },
];

export function WhyNimbo() {
  return (
    <section className="relative overflow-hidden bg-brand py-[clamp(68px,9vw,130px)] text-brand-ink">
      <span className="pointer-events-none absolute -left-[120px] -top-[200px] h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--accent)_55%,transparent),transparent_70%)] opacity-60" />
      <div className="relative z-[1] mx-auto max-w-[1140px] px-6">
        <p className="eyebrow !text-accent-2 [&::before]:bg-accent-2">Por qué Nimbo</p>
        <h2 className="max-w-[20ch] text-[clamp(2.1rem,4.6vw,3.4rem)] text-brand-ink">
          Un socio tecnológico, no solo un proveedor.
        </h2>
        <div className="mt-[50px] grid grid-cols-1 gap-7 min-[480px]:grid-cols-2 min-[860px]:grid-cols-4">
          {ITEMS.map((it) => (
            <div key={it.title}>
              <div className="font-display text-[2.6rem] font-extrabold leading-none text-accent-2 tabular-nums">
                {it.big}
              </div>
              <h3 className="mb-[6px] mt-[10px] text-[1.15rem] text-brand-ink">{it.title}</h3>
              <p className="text-[0.95rem] text-[color-mix(in_srgb,var(--brand-ink)_78%,transparent)]">
                {it.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
