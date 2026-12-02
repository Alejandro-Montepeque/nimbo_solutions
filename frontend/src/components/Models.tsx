interface Way {
  icon: string;
  title: string;
  sub: string;
  points: string[];
  feat?: boolean;
}

const WAYS: Way[] = [
  { icon: "💵", title: "Proyecto cerrado", sub: "Alcance y precio definidos desde el inicio.", points: ["Precio cerrado en USD", "Plazo acordado", "Ideal para webs y MVPs"] },
  { icon: "🤝", title: "Equipo dedicado", sub: "Un equipo trabajando contigo cada mes.", points: ["Dedicación continua", "Prioridades flexibles", "Ideal para producto en evolución"], feat: true },
  { icon: "☁️", title: "Soporte & Cloud", sub: "Mantenimiento y gestión mensual.", points: ["Monitoreo y mejoras", "Gestión de infraestructura", "Soporte cuando lo necesitas"] },
];

export function Models() {
  return (
    <section id="modelos" className="bg-surface py-[clamp(68px,9vw,130px)]">
      <div className="mx-auto max-w-[1140px] px-6">
        <div className="mx-auto mb-[54px] max-w-[60ch] text-center">
          <p className="eyebrow justify-center">Cómo contratarnos</p>
          <h2 className="text-[clamp(2.1rem,4.6vw,3.4rem)]">
            Modelos flexibles según tu proyecto.
          </h2>
        </div>
        <div className="mx-auto grid max-w-[460px] grid-cols-1 gap-5 md:max-w-none md:grid-cols-3">
          {WAYS.map((w) => (
            <div
              key={w.title}
              className={`relative flex flex-col rounded-card border p-8 ${
                w.feat
                  ? "border-brand bg-surface shadow-card"
                  : "border-line bg-paper"
              }`}
            >
              {w.feat && (
                <span className="absolute -top-[13px] left-7 rounded-full bg-brand px-[14px] py-[5px] text-[0.72rem] font-bold tracking-[0.04em] text-white">
                  Recomendado
                </span>
              )}
              <div className="mb-4 grid h-[46px] w-[46px] place-items-center rounded-[13px] bg-[color-mix(in_srgb,var(--brand)_12%,transparent)] text-[1.3rem]">
                {w.icon}
              </div>
              <h3 className="mb-[6px] text-[1.4rem]">{w.title}</h3>
              <p className="mb-[18px] text-[0.95rem] text-ink-soft">{w.sub}</p>
              <ul className="mb-[26px] grid list-none gap-[11px] p-0 text-[0.96rem]">
                {w.points.map((p) => (
                  <li key={p} className="flex items-start gap-[10px]">
                    <span className="flex-none font-extrabold text-brand">✓</span>
                    {p}
                  </li>
                ))}
              </ul>
              <a
                href="#cotiza"
                className={`mt-auto inline-flex items-center justify-center gap-[9px] rounded-full px-[26px] py-[14px] text-base font-bold no-underline transition-transform hover:-translate-y-0.5 ${
                  w.feat
                    ? "bg-accent text-white shadow-[0_12px_26px_-10px_var(--accent)]"
                    : "border-2 border-current text-ink opacity-85 hover:opacity-100"
                }`}
              >
                Cotizar
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
