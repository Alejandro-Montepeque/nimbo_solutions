interface Svc {
  num: string;
  icon: string;
  title: string;
  body: string;
  wide?: boolean;
}

const SERVICES: Svc[] = [
  { num: "01", icon: "🌐", title: "Sitios web", body: "Páginas rápidas, modernas y pensadas para convertir. Desde una landing hasta un portal completo, cuidando el diseño y el rendimiento." },
  { num: "02", icon: "📱", title: "Apps a la medida", body: "Aplicaciones web y móviles diseñadas alrededor de tus procesos reales. Escalables, seguras y fáciles de usar." },
  { num: "03", icon: "🧭", title: "Consultoría tecnológica", body: "Te ayudamos a decidir: arquitectura, hoja de ruta y elección de tecnología para que inviertas en lo que de verdad suma." },
  { num: "04", icon: "☁️", title: "IT & Cloud", body: "Infraestructura, migración a Google Cloud y mantenimiento. Tus sistemas estables y al día, sin que tengas que preocuparte." },
  { num: "05", icon: "🤖", title: "IA & Agentes", wide: true, body: "Desarrollamos agentes de IA, chatbots inteligentes e integraciones con modelos como Gemini u OpenAI para automatizar tu atención, tus procesos y tu soporte. Llevamos la inteligencia artificial a tu negocio de forma práctica y medible." },
];

export function Services() {
  return (
    <section id="servicios" className="py-[clamp(68px,9vw,130px)]">
      <div className="mx-auto max-w-[1140px] px-6">
        <div className="mb-[54px] max-w-[60ch]">
          <p className="eyebrow">Lo que hacemos</p>
          <h2 className="text-[clamp(2.1rem,4.6vw,3.4rem)]">
            Cinco formas de impulsar tu tecnología.
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {SERVICES.map((s) => (
            <article
              key={s.num}
              className={`group relative overflow-hidden rounded-card border border-line bg-surface p-[34px] transition-all duration-200 hover:-translate-y-[5px] hover:shadow-card ${
                s.wide
                  ? "border-[color-mix(in_srgb,var(--accent)_35%,var(--line))] sm:col-span-2"
                  : "hover:border-[color-mix(in_srgb,var(--brand)_40%,var(--line))]"
              }`}
            >
              <div
                className={`absolute right-7 top-7 grid h-12 w-12 place-items-center rounded-[13px] text-[1.35rem] ${
                  s.wide
                    ? "bg-[color-mix(in_srgb,var(--accent)_14%,transparent)] text-accent"
                    : "bg-[color-mix(in_srgb,var(--brand)_12%,transparent)] text-brand"
                }`}
              >
                {s.icon}
              </div>
              <div className="font-display text-[0.9rem] font-extrabold tracking-[0.05em] text-accent tabular-nums">
                {s.num}
              </div>
              <h3 className="mb-[10px] mt-[10px] text-[1.4rem]">{s.title}</h3>
              <p className="text-[0.98rem] text-ink-soft">{s.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
