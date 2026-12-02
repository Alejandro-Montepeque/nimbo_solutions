export function Hero() {
  return (
    <section className="relative overflow-hidden py-[clamp(70px,9vw,120px)]">
      <span className="blob b1 h-[340px] w-[340px] opacity-55" />
      <span className="blob b2 h-[240px] w-[240px] opacity-45" />
      <div className="relative z-[1] mx-auto max-w-[920px] px-6 text-center">
        <span className="reveal mb-[26px] inline-flex items-center gap-2 rounded-full border border-line bg-surface px-[15px] py-[7px] text-[0.84rem] font-semibold shadow-card">
          <span className="ping-dot" /> Agenda abierta · recibimos nuevos proyectos
        </span>
        <h1 className="reveal reveal-2 text-[clamp(2.8rem,7.5vw,5.4rem)]">
          Tus ideas se vuelven <span className="text-brand">producto</span>.{" "}
          <span className="mark">Sin vueltas.</span>
        </h1>
        <p className="reveal reveal-3 mx-auto mt-[26px] max-w-[60ch] text-[1.2rem] text-ink-soft">
          En Nimbo Solutions diseñamos y construimos sitios web, apps y soluciones
          cloud para empresas que quieren crecer. Tecnología seria, trato cercano y
          una cotización clara desde el primer mensaje.
        </p>
        <div className="reveal reveal-4 mt-[34px] flex flex-wrap justify-center gap-[14px]">
          <a
            className="inline-flex items-center gap-[9px] rounded-full bg-accent px-[26px] py-[14px] text-base font-bold text-white no-underline shadow-[0_12px_26px_-10px_var(--accent)] transition-transform hover:-translate-y-0.5"
            href="#cotiza"
          >
            Cotiza tu proyecto →
          </a>
          <a
            className="inline-flex items-center gap-[9px] rounded-full border-2 border-current px-[26px] py-[14px] text-base font-bold text-ink no-underline opacity-85 transition-opacity hover:opacity-100"
            href="#servicios"
          >
            Ver lo que hacemos
          </a>
        </div>
        <p className="reveal reveal-4 mt-[22px] text-[0.92rem] text-ink-soft">
          Para startups, pymes y grandes empresas. Escríbenos y cotiza tu proyecto sin
          compromiso.
        </p>
      </div>
    </section>
  );
}
