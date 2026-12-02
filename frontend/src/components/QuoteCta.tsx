import { useState, type FormEvent } from "react";
import { enviarCotizacion } from "../lib/api";
import { whatsappLink } from "../lib/site";

const TIPOS = [
  "Sitio web",
  "App móvil o web",
  "IA / Chatbot",
  "Consultoría tecnológica",
  "IT & Cloud",
  "Otro",
];

type Estado = "idle" | "enviando" | "ok" | "error";

const fieldCls =
  "w-full rounded-[14px] border-2 border-white/20 bg-white/[0.08] px-4 py-[13px] text-base text-white placeholder:text-white/50 focus-visible:outline-[3px] focus-visible:outline-accent focus-visible:outline-offset-2";

export function QuoteCta() {
  const [estado, setEstado] = useState<Estado>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const nombre = String(data.get("nombre") ?? "").trim();
    const contacto = String(data.get("contacto") ?? "").trim();
    const tipo = String(data.get("tipo") ?? "").trim();
    const mensaje = String(data.get("mensaje") ?? "").trim();

    if (!nombre || !contacto || !tipo) return;

    setEstado("enviando");
    setError("");
    try {
      await enviarCotizacion({ nombre, contacto, tipo, mensaje });
      setEstado("ok");
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo enviar.");
      setEstado("error");
    }
  }

  return (
    <section id="cotiza" className="py-[clamp(68px,9vw,130px)]">
      <div className="mx-auto max-w-[1140px] px-6">
        <div className="relative overflow-hidden rounded-[30px] bg-[#0f1124] p-[clamp(42px,6vw,78px)] text-center text-white">
          <span className="pointer-events-none absolute -left-[90px] -top-[160px] h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,var(--brand),transparent_70%)] opacity-75" />
          <span className="pointer-events-none absolute -bottom-[150px] -right-[80px] h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle,var(--accent),transparent_70%)] opacity-60" />

          <div className="relative z-[1]">
            <p className="eyebrow justify-center !text-accent-2 [&::before]:bg-accent-2">
              Cotización gratis
            </p>
            <h2 className="mx-auto max-w-[20ch] text-[clamp(2.1rem,4.6vw,3.4rem)] text-white">
              ¿Tienes un proyecto en mente? Cotízalo gratis.
            </h2>
            <p className="mx-auto mt-[18px] max-w-[52ch] text-white/[0.78]">
              Cuéntanos qué necesitas y te enviamos una cotización clara, en dólares y
              sin compromiso. Te respondemos en menos de 24 horas.
            </p>

            {estado === "ok" ? (
              <p className="mt-6 text-[1.1rem] font-bold text-accent-2">
                ¡Listo! Recibimos tu solicitud. Te contactamos muy pronto con tu
                cotización. 🚀
              </p>
            ) : (
              <>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener"
                  className="mt-[30px] inline-flex items-center gap-[9px] rounded-full bg-[#25d366] px-[26px] py-[14px] text-base font-bold text-[#0a2e17] no-underline transition-transform hover:-translate-y-0.5"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-5 w-5">
                    <path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.945C.16 5.335 5.495 0 12.05 0a11.82 11.82 0 018.413 3.488 11.82 11.82 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.82 9.82 0 001.599 5.33l-.999 3.648 3.889-1.785zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.521-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.017-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                  </svg>
                  Cotiza por WhatsApp
                </a>

                <div className="mx-auto mb-0.5 mt-6 flex max-w-[420px] items-center gap-[14px] text-[0.82rem] text-white/50 before:h-px before:flex-1 before:bg-white/[0.18] after:h-px after:flex-1 after:bg-white/[0.18]">
                  o déjanos tus datos
                </div>

                <form onSubmit={onSubmit} noValidate className="mx-auto mt-[18px] grid max-w-[520px] gap-3 text-left">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <input name="nombre" type="text" placeholder="Tu nombre" aria-label="Tu nombre" required className={fieldCls} />
                    <input name="contacto" type="text" placeholder="Correo o WhatsApp" aria-label="Correo o WhatsApp" required className={fieldCls} />
                  </div>
                  <select name="tipo" aria-label="Tipo de proyecto" required defaultValue="" className={`${fieldCls} cursor-pointer appearance-none [color-scheme:light] invalid:text-white/50`}>
                    <option value="" disabled style={{ backgroundColor: "#fff", color: "#13141c" }}>¿Qué necesitas?</option>
                    {TIPOS.map((t) => (
                      <option key={t} value={t} style={{ backgroundColor: "#fff", color: "#13141c" }}>{t}</option>
                    ))}
                  </select>
                  <textarea name="mensaje" placeholder="Cuéntanos brevemente tu proyecto…" aria-label="Tu proyecto" className={`${fieldCls} min-h-[92px] resize-y`} />
                  <button
                    type="submit"
                    disabled={estado === "enviando"}
                    className="mt-1 inline-flex items-center justify-center gap-[9px] rounded-full bg-white px-[26px] py-[14px] text-base font-bold text-brand-2 no-underline transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {estado === "enviando" ? "Enviando…" : "Quiero mi cotización"}
                  </button>
                  {estado === "error" && (
                    <p className="text-[0.9rem] font-semibold text-accent-2" role="alert">
                      {error} Puedes escribirnos por WhatsApp mientras tanto.
                    </p>
                  )}
                </form>
                <p className="mt-4 text-[0.85rem] text-white/[0.62]">
                  Sin spam. Solo te escribimos por tu cotización.
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
