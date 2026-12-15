---
trigger: glob
globs: "*.tsx, *.ts, *.astro"
---

# Regla de Performance y Sincronización Única de Animaciones (Lenis + GSAP)

Basado estrictamente en el patrón verificado en `.reference-repos/lenis-gsap-lab/src/App.jsx` y `src/motion.js`:

## 1. Instancia Global Única de `Lenis`
- Existirá **UNA SOLA instancia global de `Lenis`** inicializada en el cliente raíz del layout (`src/scripts/smoothScroll.ts` montado desde `BaseLayout.astro`) y expuesta de forma tipada en `window.__lenis` para navegación suave de anclas (`#nosotros`, `#productos`, `#quiero-ser-cliente`, etc.).
- **PROHIBIDO** instanciar `new Lenis()` dentro de islas React individuales (`Navbar`, `CatalogSimulator`, `AppSmartScrollytelling`, etc.). Las islas que necesiten hacer scroll programático deben invocar `window.__lenis?.scrollTo(target, { offset })` con fallback nativo `scrollIntoView({ behavior: 'smooth' })`.

## 2. Sincronización Obligatoria con `gsap.ticker` y `ScrollTrigger`
- `Lenis` NO debe correr en un loop `requestAnimationFrame` separado de GSAP. Debe conectarse al reloj maestro de GSAP exactamente así:
  ```ts
  gsap.registerPlugin(ScrollTrigger);

  const lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });

  lenis.on('scroll', ScrollTrigger.update);
  const onTick = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(onTick);
  gsap.ticker.lagSmoothing(0);
  ```
- Al desmontar o limpiar en HMR/navegación, siempre ejecutar `gsap.ticker.remove(onTick)` y `lenis.destroy()`.

## 3. Gateo con `gsap.matchMedia` y Limpieza Estricta
- Todo `ScrollTrigger`, pin de scrollytelling (Sección 6 *App SMART*), dibujo de ruta SVG (`stroke-dashoffset` en Sección 5 *Envíos*) o revelado (`[data-anim]`, `[data-mask]`, `[data-draw]`) debe envolverse en `gsap.matchMedia()`:
  ```ts
  const mm = gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    // Timelines y ScrollTriggers aquí
  });
  ```
- En islas React, todo efecto GSAP debe limpiarse con `mm.revert()` o `gsap.context(() => ..., scopeRef)` en el `return` del `useEffect`.
