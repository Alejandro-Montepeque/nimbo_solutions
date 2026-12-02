import { Logo } from "./Logo";

export function Nav({ onToggleTheme }: { onToggleTheme: () => void }) {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-[color-mix(in_srgb,var(--paper)_82%,transparent)] backdrop-blur-[14px]">
      <div className="mx-auto flex h-18 max-w-[1140px] items-center justify-between px-6">
        <a
          href="#"
          className="flex items-center gap-[11px] font-display text-[1.28rem] font-extrabold tracking-[-0.03em] no-underline"
        >
          <Logo />
          Nimbo
        </a>
        <nav className="flex items-center gap-6">
          <a className="hidden text-[0.95rem] font-semibold text-ink-soft no-underline transition-colors hover:text-ink md:inline" href="#servicios">Servicios</a>
          <a className="hidden text-[0.95rem] font-semibold text-ink-soft no-underline transition-colors hover:text-ink md:inline" href="#nosotros">Nosotros</a>
          <a className="hidden text-[0.95rem] font-semibold text-ink-soft no-underline transition-colors hover:text-ink md:inline" href="#proceso">Cómo trabajamos</a>
          <a className="hidden text-[0.95rem] font-semibold text-ink-soft no-underline transition-colors hover:text-ink md:inline" href="#faq">Preguntas</a>
          <button
            onClick={onToggleTheme}
            aria-label="Cambiar tema"
            className="grid h-10 w-10 cursor-pointer place-items-center rounded-[11px] border-[1.5px] border-line bg-transparent text-[1.05rem] text-ink-soft hover:border-ink-soft hover:text-ink"
          >
            ◐
          </button>
          <a
            className="inline-flex items-center gap-[9px] rounded-full bg-accent px-[26px] py-[14px] text-base font-bold text-white no-underline shadow-[0_12px_26px_-10px_var(--accent)] transition-transform hover:-translate-y-0.5"
            href="#cotiza"
          >
            Cotiza gratis
          </a>
        </nav>
      </div>
    </header>
  );
}
