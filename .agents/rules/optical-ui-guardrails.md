---
trigger: glob
globs: "*.astro, *.tsx, *.ts, *.css"
---

# Guardrails Estrictos de Marca e Ingeniería Óptica (SMART OPTICAL)

Al crear o editar cualquier archivo `.astro`, `.tsx`, `.ts` o `.css` en **SMART OPTICAL** (Hitos 1 a 4), cumplí taxativamente estas reglas:

## 1. Fidelidad al Logo Original y Paleta Oficial (`#FFF200` + `#09090B` + `#FFFFFF`)
- **OBLIGATORIO** usar únicamente los vectores originales 1:1 del logo oficial (`src/data/brandLogoVectors.ts` / `SmartBrandMark.tsx`). Prohibido sustituir el logo por íconos genéricos.
- **OBLIGATORIO** respetar la paleta cromática oficial derivada del logo:
  - **Smart Yellow (`#FFF200`, hover `#F2E200`):** Exclusivo para el logo, relleno de CTAs primarios con texto `#09090B` (`rounded-[2px]`) y filetes/estados activos quirúrgicos (`1px`–`2px`). Nunca usar amarillo puro como texto pequeño sobre fondo claro `#F4F4F5`/`#FFFFFF`.
  - **Negro Carbón (`#09090B` / `#111114`):** Cámaras oscuras neutras y barra de navegación arquitectónica (garantizando contraste `17.8:1` para el amarillo `#FFF200` de `smart`).
  - **Piedra Clínica (`#F4F4F5`) y Blanco (`#FFFFFF`):** Bloques editoriales claros con texto `#09090B` y grises neutros (`zinc`).

## 2. Purga Absoluta de "Technical SaaS AI Slop" y Fake UI
1. **PROHIBIDO** escribir prefijos falsos de consola (`[01] // ...`, coordenadas GPS decorativas, etiquetas `$0 COSTO` o `ONLINE 24/7`). Usar numeración limpia (`01`, `02`, `03`).
2. **PROHIBIDO** dibujar *Fake UI widgets* decorativos (tablas falsas, elipses punteadas, radares vectoriales o badges con puntitos luminosos).
3. **PROHIBIDOS** los fondos cuadriculados (`bg-grid`), los bordes blandos (`rounded-xl`, `rounded-2xl`, `rounded-3xl`) y los botones `rounded-full` o celestes/violetas ajenos a la marca.

## 3. Guardrail de 60fps en Mobile y Material Audiovisual Real
- En `< 768px`, `FloatingLensNavbar.tsx` debe usar cristal oscuro liviano (`backdrop-blur` + borde `1px`, sin `<feDisplacementMap>`).
- Cuidar el encuadre íntegro de `hero-optical-bench.mp4` y `lens-ar-coating.mp4` y mantener voseo argentino impecable (*"vos"*, *"conocé"*, *"hacé"*, *"realizá"*).
