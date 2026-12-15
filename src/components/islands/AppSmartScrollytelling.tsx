import { SITE_CONFIG } from '../../config/site.config';

interface AppStepItem {
  readonly number: string;
  readonly label: string;
}

const APP_SMART_STEPS: readonly AppStepItem[] = [
  { number: '1', label: 'Descargá la app' },
  { number: '2', label: 'Creá o ingresá a tu cuenta' },
  { number: '3', label: 'Cargá tu pedido' },
  { number: '4', label: 'Nosotros nos encargamos del resto' },
] as const;

export function AppSmartScrollytelling() {
  const handleScrollToBecomeClient = (
    event: React.MouseEvent<HTMLAnchorElement>
  ) => {
    event.preventDefault();
    const target = document.querySelector<HTMLElement>(
      SITE_CONFIG.becomeClientHref
    );
    if (target) {
      if (window.__lenis) {
        window.__lenis.scrollTo(target, { offset: -72, duration: 1.1 });
      } else {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <section
      id="app-smart"
      className="relative w-full bg-clinical-100 py-24 sm:py-32 text-obsidian-950 border-t border-obsidian-950/12"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Cabecera protagonista de APP SMART */}
        <div className="grid grid-cols-1 items-end justify-between gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-3">
              <span
                className="h-[3px] w-6 bg-obsidian-950 border-r-[6px] border-r-smart-yellow"
                aria-hidden="true"
              />
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-600">
                App SMART
              </p>
            </div>

            <h2 className="mt-5 text-[clamp(2.35rem,4.7vw,4.15rem)] font-bold leading-[1.03] tracking-[-0.035em] text-obsidian-950">
              SMART, ahora aún más rápido
            </h2>
            <p className="mt-4 max-w-[46ch] text-lg sm:text-xl leading-relaxed text-zinc-600">
              Hacé tus pedidos cuando quieras, estés donde estés.
            </p>
          </div>

          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <a
              href={SITE_CONFIG.orderPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex w-full sm:w-auto items-center justify-center gap-3 rounded-[2px] bg-smart-yellow px-8 py-5 text-sm font-bold uppercase tracking-[0.12em] text-obsidian-950 transition-colors duration-200 hover:bg-smart-yellow-hover"
            >
              <span>INGRESAR A SMART</span>
              <span
                aria-hidden="true"
                className="text-base transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </a>
          </div>
        </div>

        {/* Los 4 pasos limpios en grilla arquitectónica (sin muestra falsa de pantalla) */}
        <div className="mt-14 sm:mt-16 grid grid-cols-1 divide-y divide-obsidian-950/14 border-t border-b border-obsidian-950/14 bg-white sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:divide-obsidian-950/14">
          {APP_SMART_STEPS.map((step, idx) => (
            <div
              key={step.number}
              className={`flex flex-col justify-between p-8 sm:p-10 ${
                idx === 1 ? 'sm:border-l sm:border-obsidian-950/14 lg:border-l-0' : ''
              } ${
                idx >= 2 ? 'sm:border-t sm:border-obsidian-950/14 lg:border-t-0' : ''
              }`}
            >
              <span className="inline-flex h-10 w-10 items-center justify-center bg-obsidian-950 font-mono text-sm font-bold text-smart-yellow">
                {step.number}
              </span>

              <p className="mt-10 text-xl sm:text-[22px] font-semibold leading-snug tracking-[-0.02em] text-obsidian-950">
                {step.label}
              </p>
            </div>
          ))}
        </div>

        {/* Bloque inferior de alta para nuevas ópticas */}
        <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-obsidian-950/14 pb-8">
          <p className="text-base font-medium text-zinc-700">
            ¿Todavía no tenés una cuenta?
          </p>
          <a
            href={SITE_CONFIG.becomeClientHref}
            onClick={handleScrollToBecomeClient}
            className="inline-flex items-center justify-center rounded-[2px] border border-obsidian-950 px-5 py-3 text-xs font-bold uppercase tracking-[0.1em] text-obsidian-950 transition-colors duration-200 hover:bg-obsidian-950 hover:text-white"
          >
            SOLICITAR ALTA COMO CLIENTE
          </a>
        </div>
      </div>
    </section>
  );
}
