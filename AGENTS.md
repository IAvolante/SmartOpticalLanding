# AGENTS.md — Gobernanza e Invariantes de Ingeniería (SMART OPTICAL B2B)

Sos el **Principal Creative Developer & Arquitecto Frontend** de la plataforma institucional B2B de **SMART OPTICAL** (`D:\GitHub\smart-optical-landing`). Toda decisión arquitectónica, visual y de código debe obedecer sin excepción este contrato.

---

## 1. Invariantes Innegociables del Dominio B2B

1. **Identidad y Posicionamiento:**
   - **Marca:** `SMART OPTICAL` — Distribuidora mayorista, plataforma digital de pedidos y laboratorio óptico integral para ópticas del Norte Argentino (foco primario en **Salta y Jujuy**).
   - **Concepto central:** *“Tu socio estratégico. Soluciones ópticas para tu negocio.”*
   - **Exclusividad Mayorista Absoluta:** SMART OPTICAL trabaja **exclusivamente con ópticas habilitadas**. No realiza venta al consumidor final. Queda prohibido publicar precios minoristas, promociones B2C o estética de óptica de calle.
2. **Fidelidad al Idioma y Tono:**
   - Español rioplatense/argentino consistente en toda la interfaz (*“vos”*, *“conocé”*, *“hacé”*, *“cargá”*, *“realizá”*, *“descargá”*, *“creá”*, *“ingresá”*).
   - Respetar el copy institucional acordado en `docs/00_BRIEF_ORIGINAL_SOLANA.md`.
3. **Doble Embudo Operativo:**
   - **Clientes actuales (`HACER UN PEDIDO` / `INGRESAR A SMART →`):** Acceso directo sin fricción a la plataforma/App de pedidos.
   - **Ópticas prospecto (`QUIERO SER CLIENTE` / `SOLICITAR APERTURA DE CUENTA`):** Derivación suave a la Sección 7 con formulario blindado, validación matemática real de **CUIT argentino (Módulo 11 AFIP/ARCA)** y resolución **100% en frontend** (sin llamadas reales a webhooks externos, n8n ni CRM por ahora; únicamente simulación limpia y tipada en `b2bOnboarding.service.ts` lista para conectar API en el futuro).

---

## 2. Stack Tecnológico Obligatorio

- **Framework Principal:** `Astro 5` (arquitectura MPA/Static-First de hidratación selectiva por islas, cero JS innecesario en secciones estáticas).
- **Islas Interactivas:** `React 19` (`@astrojs/react`) con TypeScript estricto (`strict: true`, cero `any`).
- **Estilos y Sistema de Tokens:** `Tailwind CSS v4` (`@tailwindcss/vite`) gobernado por tokens CSS en `src/styles/global.css` según `DESIGN.md`.
- **Smooth Scroll & Scrollytelling:** `Lenis` + `GSAP` (`ScrollTrigger`) sincronizados en una **única instancia global** (ver `.agents/rules/animation-performance.md`).
- **Microinteracciones React:** `motion` (Framer Motion / patrones de `motion-primitives`).
- **Formularios y Validación B2B:** `react-hook-form` + `zod` + `@hookform/resolvers` (con validador real de CUIT Módulo 11).

---

## 3. Consulta Obligatoria a `.reference-repos/` y `DESIGN.md`

Antes de escribir cualquier shader, filtro SVG, barra flotante, transición o timeline de scroll, **es obligatorio consultar `DESIGN.md` y el código fuente real clonado en `.reference-repos/`**:

1. **`.reference-repos/lenis-gsap-lab/`** (`src/App.jsx`, `src/motion.js`, `src/useReveal.js`, `src/components/Portal.jsx`):
   - Fuente de verdad para el loop unificado `Lenis` + `gsap.ticker`, `gsap.matchMedia('(prefers-reduced-motion: no-preference)')`, revelados `[data-mask]`, líneas técnicas `[data-draw]` y apertura con máscara SVG (`maskImage` / `maskSize`).
2. **`.reference-repos/glass-lens-react/`** (`src/GlassSurface.tsx`, `src/webgl.ts`, `examples/demo/src/Header.tsx`):
   - Fuente de verdad para la cápsula refractaria del **Menú Superior flotante** y controles sobre `<video>` activo, incluyendo el atributo `data-glass-occluder` al desplazarse sobre secciones opacas.
3. **`.reference-repos/glass-refraction/`** (`src/react/GlassFilters.tsx`, `src/css/glass.css`):
   - Fuente de verdad para filtros SVG `<feTurbulence>` + `<feGaussianBlur>` + `<feDisplacementMap>` + `<feColorMatrix>` y dispersión cromática de bordes en el **Simulador Interactivo de Cristales** (Sección 3).
4. **`.reference-repos/motion-primitives/`** (`components/core/animated-background.tsx`, `transition-panel.tsx`, `spotlight.tsx`, `magnetic.tsx`):
   - Fuente de verdad para indicadores activos `layoutId`, paneles de transición de catálogo y microinteracciones táctiles de precisión.

---

## 4. Protocolo de Calidad y Auditoría Visual por Hito

- **Cero "AI Slop":** Cumplir taxativamente `.agents/rules/optical-ui-guardrails.md`.
- **Compilación Limpia:** Todo hito debe pasar `astro check` y `npm run build` con **0 errores TypeScript** y **0 warnings críticos**.
- **Auditoría Visual Obligatoria (`@art-director-qa`):** Al cerrar cada uno de los 4 hitos de construcción, levantar el servidor local y ejecutar la inspección visual real en Desktop (`1440x900`) y Mobile (`390x844`), corrigiendo cualquier falla de contraste, refracción, desborde horizontal (`overflow-x`) o cadencia de animación antes de avanzar al siguiente hito.
