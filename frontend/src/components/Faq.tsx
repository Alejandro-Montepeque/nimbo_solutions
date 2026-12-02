const FAQS = [
  { q: "¿Trabajan con empresas pequeñas y grandes?", a: "Sí. Adaptamos el alcance y el modelo de trabajo tanto a una startup que empieza como a una empresa consolidada que necesita un socio tecnológico.", open: true },
  { q: "¿Cómo pido una cotización?", a: "Escríbenos desde el formulario o al correo con una idea de lo que necesitas. Te respondemos en menos de 24 horas con una cotización clara en dólares, sin compromiso." },
  { q: "¿Cuánto cuesta un proyecto?", a: "Depende del alcance. Tras una primera conversación te damos una cotización clara y cerrada en dólares, sin costos ocultos. Pedirla no te compromete a nada." },
  { q: "¿Dan mantenimiento después de entregar?", a: "Sí. Ofrecemos planes de soporte y gestión cloud para que tu producto siga estable, seguro y mejorando con el tiempo." },
];

export function Faq() {
  return (
    <section id="faq" className="py-[clamp(68px,9vw,130px)]">
      <div className="mx-auto max-w-[1140px] px-6">
        <div className="mx-auto mb-[54px] max-w-[60ch] text-center">
          <p className="eyebrow justify-center">Preguntas frecuentes</p>
          <h2 className="text-[clamp(2.1rem,4.6vw,3.4rem)]">Lo que quizá te preguntas.</h2>
        </div>
        <div className="mx-auto max-w-[760px]">
          {FAQS.map((f) => (
            <details
              key={f.q}
              open={f.open}
              className="group border-b border-line py-5"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-[1.14rem] font-bold [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="grid h-7 w-7 flex-none place-items-center rounded-lg bg-[color-mix(in_srgb,var(--brand)_12%,transparent)] text-[1.4rem] leading-none text-brand transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-[14px] max-w-[66ch] text-ink-soft">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
