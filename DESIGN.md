# DESIGN.md — Identidad Oficial y Dirección de Arte Industrial (SMART OPTICAL B2B)

> **Dirección de Arte Rectora:** *Industrial Optical Precision & Official Brand Identity*  
> **Activo Oficial de Marca:** Logotipo e isotipo vectorial original de **SMART OPTICAL** (`smart` + lámpara luminosa en **Smart Yellow `#FFF200`** y `optical` + trazos orgánicos en **Negro Carbón `#09090B` / Blanco `#FFFFFF`** sobre fondos oscuros).  
> **Referencias estructurales:**
> - **`optikos.com` & `iengraveoptics.com`:** Rigor industrial de ingeniería óptica, planos arquitectónicos limpios sin texturas escolares, tipografía contundente con aire generoso, cortes rectos (`0px`–`2px`) y video macro real de cristales oftálmicos.
> - **`longo.studio` (estrictamente acotado):** Únicamente la **intro cinemática con el logo original abriéndose directamente sobre el video real** y la **barra superior oscura de vidrio arquitectónico**.

---

## 1. Paleta Cromática Oficial (Extraída del PDF Original de Marca)

Toda la interfaz se articula exclusivamente sobre el ADN cromático del logo oficial (**Amarillo Óptico `#FFF200` + Negro Carbón `#09090B` + Blanco Puro `#FFFFFF` / Piedra Clínica `#F4F4F5`**), eliminando tonos azulados ajenos a la marca:

### Acento Primario de Marca (Smart Yellow — `CMYK 0, 0, 100, 0`)
- `--so-brand-yellow`: **`#FFF200`** — Color insignia del isotipo y de `smart`. Se aplica con disciplina quirúrgica en:
  1. **Logo oficial** (`SmartBrandMark` en variantes horizontal y apilada).
  2. **CTA Primario (`HACER UN PEDIDO` / `INGRESAR A SMART`)** con texto en Negro Carbón `#09090B` (contraste `17.8:1` WCAG AAA) y esquinas precisas (`2px`).
  3. **Indicadores activos de precisión** (`1.5px` de subrayado activo en navegación, `2px` de borde izquierdo en familia activa del catálogo, fila seleccionada y control UV).

### Superficies Oscuras (Negro Carbón — `CMYK 0, 0, 0, 100`)
- `--so-obsidian-950`: **`#09090B`** — Cámara oscura neutra de laboratorio (Hero, Navbar acoplado, Banco de Prueba de Productos, App SMART, Footer).
- `--so-obsidian-900`: **`#111114`** — Superficie elevada de estudio sobre cámara oscura.

### Superficies Clínicas Editoriales (Sin Cuadrícula de Fondo)
- `--so-clinical-100`: **`#F4F4F5`** — Superficie arquitectónica clara neutra (cero patrones cuadriculados `bg-grid`).
- `--so-clinical-000`: **`#FFFFFF`** — Plano puro para celdas contiguas separadas por filetes finos de `1px` (`rgba(9, 9, 11, 0.13)`).

---

## 2. Uso del Logo Oficial (`SmartBrandMark`)

- Se utiliza **siempre el dibujo vectorial 1:1 original** extraído del PDF oficial (`src/data/brandLogoVectors.ts`), prohibiendo reemplazarlo por iconos genéricos o tipografías aproximadas.
- **Sobre superficies oscuras (`#09090B` — Navbar, Intro, Footer):**
  - Relleno interior de lámpara y palabra `smart`: `#FFF200` (con media luna de brillo blanco `#FFFFFF` original).
  - Palabra `optical`, haces superiores de luz y línea base: `#FFFFFF` para legibilidad `AAA` absoluta sobre fondo negro, preservando los trazos internos negros del filamento y rosca sobre el cuerpo iluminado de la lámpara.
- **Sobre superficies blancas puras (si se requiere sello institucional claro):**
  - Mantiene los colores exactos de impresión (`#FFF200` + `#1D1D1B`).

---

## 3. Tipografía, Geometría y Reglas Anti-"Technical SaaS Slop"

1. **Tipografía:** `Plus Jakarta Sans` para titulares y lectura B2B + `JetBrains Mono` (`tabular-nums`) únicamente en numeración sobria (`01`–`05`), índices de refracción (`1.50`–`1.67`) y `CUIT`.
2. **Geometría Arquitectónica (`0px` a `2px`):** Cortes rectos (`rounded-none` o `rounded-[2px]`) y filetes continuos de `1px`.
3. **Prohibiciones Permanentes (Hitos 1 a 4):**
   - Prohibido cualquier prefijo `[0X] // ...` o etiqueta falsa de consola/telemetría.
   - Prohibido cualquier *Fake UI widget* decorativo (tablas falsas, radares inventados, pills con puntitos verdes).
   - Prohibidos los fondos cuadriculados (`bg-grid`) y tarjetas `rounded-2xl`.
   - Prohibidos los botones `rounded-full` o colores ajenos a la identidad (`#FFF200` + `#09090B` + `#FFFFFF`).
