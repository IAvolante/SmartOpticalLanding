import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

gsap.registerPlugin(ScrollTrigger);

let initialized = false;

export function initSmoothScrollEngine(): () => void {
  if (typeof window === 'undefined' || initialized) {
    return () => {};
  }
  initialized = true;

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  let lenis: Lenis | undefined;
  let onGsapTick: ((time: number) => void) | undefined;

  if (!prefersReducedMotion) {
    // 1. Única instancia global de Lenis (patrón .reference-repos/lenis-gsap-lab/src/App.jsx)
    lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);
    onGsapTick = (time: number) => {
      lenis?.raf(time * 1000);
    };
    gsap.ticker.add(onGsapTick);
    gsap.ticker.lagSmoothing(0);

    window.__lenis = lenis;
  }

  // 2. Revelados declarativos globales (data-anim, data-mask, data-draw, data-stagger)
  const mm = gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const getDelay = (el: HTMLElement): number =>
      Number.parseFloat(el.dataset.delay ?? '0') || 0;

    gsap.utils.toArray<HTMLElement>('[data-anim]').forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 34 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          delay: getDelay(el),
          scrollTrigger: {
            trigger: el,
            start: 'top 98%',
            once: true,
          },
        }
      );
    });

    gsap.utils.toArray<HTMLElement>('[data-mask]').forEach((el) => {
      gsap.fromTo(
        el,
        { clipPath: 'inset(0 0 104% 0)', y: 20 },
        {
          clipPath: 'inset(0 0 -4% 0)',
          y: 0,
          duration: 1.05,
          ease: 'power4.out',
          delay: getDelay(el),
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
        }
      );
    });

    gsap.utils.toArray<HTMLElement>('[data-draw]').forEach((el) => {
      gsap.fromTo(
        el,
        { scaleX: 0 },
        {
          scaleX: 1,
          transformOrigin: '0% 50%',
          duration: 1.05,
          ease: 'power3.inOut',
          delay: getDelay(el),
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            once: true,
          },
        }
      );
    });

    gsap.utils.toArray<HTMLElement>('[data-stagger]').forEach((container) => {
      const children = Array.from(container.children) as HTMLElement[];
      if (children.length === 0) return;

      gsap.fromTo(
        children,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.78,
          ease: 'power3.out',
          stagger: 0.07,
          scrollTrigger: {
            trigger: container,
            start: 'top 98%',
            once: true,
          },
        }
      );
    });
  });

  // 3. Interceptación limpia de enlaces hash (#seccion) usando la instancia única de Lenis
  const handleAnchorClick = (event: MouseEvent) => {
    const target = event.target as HTMLElement | null;
    const anchor = target?.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!anchor) return;

    const hash = anchor.getAttribute('href');
    if (!hash || hash === '#') return;

    const destination = document.querySelector<HTMLElement>(hash);
    if (!destination) return;

    event.preventDefault();
    if (window.__lenis) {
      window.__lenis.scrollTo(destination, { offset: -88, duration: 1.1 });
    } else {
      destination.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  document.addEventListener('click', handleAnchorClick);

  return () => {
    document.removeEventListener('click', handleAnchorClick);
    mm.revert();
    if (onGsapTick) {
      gsap.ticker.remove(onGsapTick);
    }
    lenis?.destroy();
    window.__lenis = undefined;
    initialized = false;
  };
}
