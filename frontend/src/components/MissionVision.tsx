export function MissionVision() {
  return (
    <section id="nosotros" className="py-[clamp(68px,9vw,130px)]">
      <div className="mx-auto max-w-[1140px] px-6">
        <div className="mb-[54px] max-w-[60ch]">
          <p className="eyebrow">Quiénes somos</p>
          <h2 className="text-[clamp(2.1rem,4.6vw,3.4rem)]">
            Nacimos para que crear tecnología sea simple.
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <article className="rounded-card border border-line bg-surface p-[38px]">
            <span className="mb-4 inline-block font-display text-[0.8rem] font-extrabold uppercase tracking-[0.08em] text-accent">
              Nuestra misión
            </span>
            <p className="text-balance font-display text-[1.42rem] font-medium leading-[1.3] tracking-[-0.01em]">
              Ayudar a empresas de todos los tamaños a crecer con tecnología hecha a su
              medida —sitios web, apps y soluciones cloud— con cercanía, claridad y
              resultados reales.
            </p>
          </article>
          <article className="rounded-card border border-brand bg-brand p-[38px]">
            <span className="mb-4 inline-block font-display text-[0.8rem] font-extrabold uppercase tracking-[0.08em] text-accent-2">
              Nuestra visión
            </span>
            <p className="text-balance font-display text-[1.42rem] font-medium leading-[1.3] tracking-[-0.01em] text-white">
              Ser el socio tecnológico de referencia en Latinoamérica: que cualquier
              empresa pueda convertir su idea en producto, sin fricción ni
              complicaciones.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
