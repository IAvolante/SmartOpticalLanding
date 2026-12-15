import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MAIN_NAV_LINKS, SITE_CONFIG } from '../../config/site.config';
import { SmartBrandMark } from '../ui/SmartBrandMark';

export function FloatingLensNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('inicio');

  // 1. Geometría única fija (sin cambio de tamaño): sólo consolida opacidad al scrollear
  useEffect(() => {
    let rafId = 0;

    const evaluateBarState = () => {
      rafId = 0;
      setIsScrolled(window.scrollY > 24);
    };

    const onScroll = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(evaluateBarState);
    };

    evaluateBarState();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // 2. IntersectionObserver sobre las 7 secciones del menú superior
  useEffect(() => {
    const validMenuIds = new Set(MAIN_NAV_LINKS.map((item) => item.id));
    const visibleRatios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.id;
          if (!validMenuIds.has(id)) return;
          if (entry.isIntersecting) {
            visibleRatios.set(id, entry.intersectionRatio);
          } else {
            visibleRatios.delete(id);
          }
        });

        if (window.scrollY <= 80) {
          setActiveSection('inicio');
          return;
        }

        let bestId: string | null = null;
        let bestRatio = -1;
        visibleRatios.forEach((ratio, id) => {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        });

        if (bestId) {
          setActiveSection(bestId);
        }
      },
      {
        rootMargin: '-18% 0px -55% 0px',
        threshold: [0, 0.1, 0.25, 0.5, 0.75],
      }
    );

    MAIN_NAV_LINKS.forEach((item) => {
      const sectionEl = document.getElementById(item.id);
      if (sectionEl) {
        observer.observe(sectionEl);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  // 3. Bloqueo de scroll en menú móvil y soporte Escape
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      window.__lenis?.stop();
    } else {
      document.body.style.overflow = '';
      window.__lenis?.start();
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    if (mobileMenuOpen) {
      window.addEventListener('keydown', onKeyDown);
    }

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
      window.__lenis?.start();
    };
  }, [mobileMenuOpen]);

  const navigateToHash = (href: string) => {
    setMobileMenuOpen(false);
    const target = document.querySelector<HTMLElement>(href);
    if (target) {
      if (window.__lenis) {
        window.__lenis.scrollTo(target, { offset: -72, duration: 1.1 });
      } else {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 w-full">
        <div
          className={`so-top-bar ${isScrolled ? 'so-top-bar--scrolled' : ''}`}
        >
          {/* Refracción sutil en Desktop >= 768px sobre el Hero */}
          <span
            className="so-lens-refract-layer hidden md:block"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto flex h-16 sm:h-[72px] max-w-[1360px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
            {/* Logo Oficial Original */}
            <a
              href="#inicio"
              onClick={(e) => {
                e.preventDefault();
                navigateToHash('#inicio');
              }}
              className="shrink-0 focus:outline-none"
              aria-label="SMART OPTICAL — Ir al inicio"
            >
              <SmartBrandMark variant="horizontal" tone="dark" />
            </a>

            {/* MENÚ SUPERIOR EXACTO: Inicio | Nosotros | Productos | Servicios | Envíos | App SMART | Contacto */}
            <nav
              aria-label="Navegación principal"
              className="hidden xl:flex items-center gap-5 2xl:gap-7"
            >
              {MAIN_NAV_LINKS.map((item) => {
                const isCurrent = activeSection === item.id;

                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToHash(item.href);
                    }}
                    className={`group relative whitespace-nowrap py-1 text-[11.5px] font-medium uppercase tracking-[0.1em] transition-colors duration-200 ${
                      isCurrent
                        ? 'text-white'
                        : 'text-white/72 hover:text-white'
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left bg-smart-yellow transition-transform duration-200 ${
                        isCurrent
                          ? 'scale-x-100'
                          : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </a>
                );
              })}
            </nav>

            {/* Dos botones bien visibles a la derecha: HACER UN PEDIDO (directo a App/Web) + QUIERO SER CLIENTE */}
            <div className="flex shrink-0 items-center gap-2.5">
              <a
                href={SITE_CONFIG.orderPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex shrink-0 whitespace-nowrap items-center gap-2 rounded-[2px] bg-smart-yellow px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.11em] text-obsidian-950 transition-colors duration-200 hover:bg-smart-yellow-hover"
              >
                <span>HACER UN PEDIDO</span>
                <span aria-hidden="true" className="text-xs leading-none">
                  →
                </span>
              </a>

              <a
                href={SITE_CONFIG.becomeClientHref}
                onClick={(e) => {
                  e.preventDefault();
                  navigateToHash(SITE_CONFIG.becomeClientHref);
                }}
                className="hidden md:inline-flex shrink-0 whitespace-nowrap items-center rounded-[2px] border border-white/30 px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.11em] text-white transition-colors duration-200 hover:border-smart-yellow hover:text-smart-yellow"
              >
                QUIERO SER CLIENTE
              </a>

              {/* Acceso directo mobile + menú */}
              <a
                href={SITE_CONFIG.orderPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex sm:hidden items-center rounded-[2px] bg-smart-yellow px-3 py-2 text-[10.5px] font-bold uppercase tracking-[0.1em] text-obsidian-950"
              >
                HACER UN PEDIDO
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-expanded={mobileMenuOpen}
                aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
                className="inline-flex xl:hidden h-9 w-9 items-center justify-center rounded-[2px] border border-white/25 text-white transition-colors hover:border-smart-yellow cursor-pointer"
              >
                <svg
                  viewBox="0 0 20 20"
                  className="h-4 w-4"
                  fill="none"
                  aria-hidden="true"
                >
                  {mobileMenuOpen ? (
                    <path
                      d="M5 5L15 15M15 5L5 15"
                      stroke="currentColor"
                      strokeWidth="1.4"
                    />
                  ) : (
                    <path
                      d="M3 6.5H17M3 10H17M3 13.5H17"
                      stroke="currentColor"
                      strokeWidth="1.4"
                    />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Menú desplegable Mobile / Tablet */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-obsidian-950/98 px-6 pt-24 pb-8 backdrop-blur-xl xl:hidden overflow-y-auto"
          >
            <div className="mx-auto w-full max-w-lg">
              <nav
                className="divide-y divide-white/12 border-t border-b border-white/12"
                aria-label="Menú móvil"
              >
                {MAIN_NAV_LINKS.map((item, idx) => {
                  const isCurrent = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateToHash(item.href);
                      }}
                      className={`flex items-center justify-between py-4 text-base font-medium uppercase tracking-[0.1em] ${
                        isCurrent
                          ? 'text-smart-yellow'
                          : 'text-white/90 hover:text-smart-yellow'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-xs text-white/40">
                        0{idx + 1}
                      </span>
                    </a>
                  );
                })}
              </nav>
            </div>

            <div className="mx-auto mt-8 w-full max-w-lg space-y-3">
              <a
                href={SITE_CONFIG.orderPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-[2px] bg-smart-yellow px-5 py-4 text-xs font-bold uppercase tracking-[0.12em] text-obsidian-950"
              >
                <span>HACER UN PEDIDO</span>
                <span aria-hidden="true">→</span>
              </a>
              <a
                href={SITE_CONFIG.becomeClientHref}
                onClick={(e) => {
                  e.preventDefault();
                  navigateToHash(SITE_CONFIG.becomeClientHref);
                }}
                className="flex w-full items-center justify-center rounded-[2px] border border-white/30 px-5 py-4 text-xs font-medium uppercase tracking-[0.12em] text-white"
              >
                QUIERO SER CLIENTE
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
