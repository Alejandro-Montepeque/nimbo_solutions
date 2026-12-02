import { Logo } from "./Logo";
import { SITE } from "../lib/site";

export function Footer() {
  return (
    <footer className="border-t border-line pb-9 pt-[50px]">
      <div className="mx-auto max-w-[1140px] px-6">
        <div className="flex flex-wrap justify-between gap-8">
          <div className="grid max-w-[280px] content-start gap-[10px]">
            <a href="#" className="flex items-center gap-[11px] font-display text-[1.28rem] font-extrabold tracking-[-0.03em] no-underline">
              <Logo />
              Nimbo Solutions
            </a>
            <p className="mt-[6px] text-[0.92rem] text-ink-soft">
              Sitios web, apps, consultoría y cloud para empresas que quieren crecer.
            </p>
          </div>
          <div className="grid content-start gap-[10px]">
            <b className="text-[0.78rem] uppercase tracking-[0.12em] text-ink-soft">Servicios</b>
            <a href="#servicios" className="text-[0.95rem] text-ink-soft no-underline hover:text-ink">Sitios web</a>
            <a href="#servicios" className="text-[0.95rem] text-ink-soft no-underline hover:text-ink">Apps a la medida</a>
            <a href="#servicios" className="text-[0.95rem] text-ink-soft no-underline hover:text-ink">Consultoría</a>
            <a href="#servicios" className="text-[0.95rem] text-ink-soft no-underline hover:text-ink">IT & Cloud</a>
          </div>
          <div className="grid content-start gap-[10px]">
            <b className="text-[0.78rem] uppercase tracking-[0.12em] text-ink-soft">Nimbo</b>
            <a href="#nosotros" className="text-[0.95rem] text-ink-soft no-underline hover:text-ink">Nosotros</a>
            <a href="#proceso" className="text-[0.95rem] text-ink-soft no-underline hover:text-ink">Cómo trabajamos</a>
            <a href="#modelos" className="text-[0.95rem] text-ink-soft no-underline hover:text-ink">Modelos</a>
            <a href="#faq" className="text-[0.95rem] text-ink-soft no-underline hover:text-ink">Preguntas</a>
          </div>
          <div className="grid content-start gap-[10px]">
            <b className="text-[0.78rem] uppercase tracking-[0.12em] text-ink-soft">Contacto</b>
            <a href="#cotiza" className="text-[0.95rem] text-ink-soft no-underline hover:text-ink">Cotiza tu proyecto</a>
            <a href={`mailto:${SITE.email}`} className="text-[0.95rem] text-ink-soft no-underline hover:text-ink">{SITE.email}</a>
            <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="text-[0.95rem] text-ink-soft no-underline hover:text-ink">LinkedIn</a>
          </div>
        </div>
        <div className="mt-[42px] flex flex-wrap justify-between gap-3 border-t border-line pt-6 text-[0.86rem] text-ink-soft">
          <span>© {new Date().getFullYear()} Nimbo Solutions</span>
          <span>Hecho con ☕ y código</span>
        </div>
      </div>
    </footer>
  );
}
