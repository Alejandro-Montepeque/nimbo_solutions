const STEPS = [
  { n: "1", title: "Nos escribes", body: "Nos cuentas tu idea y te enviamos una cotización clara en dólares, sin compromiso.", bg: "bg-ink text-paper" },
  { n: "2", title: "Diseñamos", body: "Prototipamos la solución para que la veas y validemos el rumbo antes de construir.", bg: "bg-brand text-white" },
  { n: "3", title: "Construimos", body: "Desarrollamos por entregas, con demos frecuentes y tu retroalimentación en cada paso.", bg: "bg-accent text-white" },
  { n: "4", title: "Lanzamos", body: "Ponemos todo en marcha y nos quedamos para el soporte y la evolución.", bg: "bg-accent-2 text-[#13141c]" },
];

export function Process() {
  return (
    <section id="proceso" className="py-[clamp(68px,9vw,130px)]">
      <div className="mx-auto max-w-[1140px] px-6">
        <div className="mb-[54px] max-w-[60ch]">
          <p className="eyebrow">Cómo trabajamos</p>
          <h2 className="text-[clamp(2.1rem,4.6vw,3.4rem)]">
            De la idea a producción en cuatro pasos.
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-6 min-[480px]:grid-cols-2 min-[860px]:grid-cols-4">
          {STEPS.map((s) => (
            <div key={s.n}>
              <div
                className={`mb-[18px] grid h-[46px] w-[46px] place-items-center rounded-[14px] font-display text-[1.1rem] font-extrabold tabular-nums ${s.bg}`}
              >
                {s.n}
              </div>
              <h3 className="mb-2 text-[1.4rem]">{s.title}</h3>
              <p className="text-[0.97rem] text-ink-soft">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
