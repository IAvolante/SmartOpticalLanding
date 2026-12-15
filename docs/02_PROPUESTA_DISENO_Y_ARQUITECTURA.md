# 02. Propuesta de Diseño UI/UX y Arquitectura — Landing B2B SMART OPTICAL

> **Proyecto:** `D:\GitHub\smart-optical-landing`  
> **Concepto rector:** *“Tu socio estratégico. Soluciones ópticas para tu negocio.”*

---

## 1. Síntesis Visual y Sistema de Diseño ("Optical Precision Lab")

El objetivo visual es despegarse por completo de una óptica minorista y proyectar una **empresa tecnológica de soluciones e ingeniería óptica B2B**, combinando las referencias enviadas por Solana:

* **De `longo.studio` (exclusivamente en Apertura + Hero + Menú):**
  * Secuencia de entrada limpia (~0.8s en primera visita) con el logo de **SMART OPTICAL** abriéndose hacia el video de laboratorio a pantalla completa y ubicándose en la barra superior.
  * Header flotante translúcido (`backdrop-blur-md`) sobre el video inicial que al hacer scroll pasa a barra compacta sólida con los 2 CTAs siempre visibles.
* **De `optikos.com` (en el desarrollo de las secciones 2 a 9):**
  * Alternancia rítmica entre superficies claras (`Blanco Óptico #F8FAFC` / `#FFFFFF`) y bloques oscuros de alto contraste (`Azul Noche Laboratorio #0B1324`) reservados para **App SMART (Sección 6)** y **Footer / cierres técnicos**.
  * Grillas modulares con bordes finos de `1px`, numeración monoespaciada (`01`..`05`) y etiquetas técnicas de tratamientos e índices (`AR Premium`, `Blue Light Cut`, `1.67 HD`, `Freeform`).

### Paleta de Tokens CSS Editables
- `--so-bg-canvas`: `#F8FAFC` (Blanco Óptico frío)
- `--so-bg-surface`: `#FFFFFF` (Tarjetas limpias)
- `--so-bg-obsidian`: `#0B1324` (Azul Noche Laboratorio)
- `--so-primary`: `#1D4ED8` (Azul Cobalto Laboratorio)
- `--so-accent-light`: `#38BDF8` (Cian Antirreflex)
- `--so-text-primary`: `#0F172A` | `--so-text-secondary`: `#475569` | `--so-border-subtle`: `#E2E8F0`
- **Tipografías:** `Plus Jakarta Sans` (Títulos) + `Inter` (Cuerpo) + `JetBrains Mono` (Índices, códigos y CUIT).

---

## 2. Recorrido Sección por Sección (0 al 9)

0. **Intro & Header Sticky (`Navbar.tsx`):** Topbar B2B (*"Venta exclusiva a ópticas habilitadas"*), logo editable SVG, links con scroll suave y par de botones `QUIERO SER CLIENTE` + `HACER UN PEDIDO →`.
1. **Home / Hero (`HeroSection.tsx`):** Video de laboratorio full-viewport silencioso + H1 *"Soluciones para hacer crecer tu óptica"* + doble CTA + dock inferior muy visual con los 4 diferenciales rápidos (*Envíos express · Calibrado gratis · Amplio stock · Pedidos por la app*).
2. **¿Por qué SMART? (`WhySmartSection.tsx`):** Bento Grid de 5 pilares (*Amplio stock, Calibrado sin cargo bonificado por App, Logística propia, Pedidos online autónomos, Atención personalizada*).
3. **Productos (`ProductsCatalogSection.tsx`):** Selector interactivo por pestañas de las 5 familias (*Monofocales [9], Monofocales Digitales [Smart Ultra], Bifocales [2], Ocupacionales [2], Multifocales [5 gamas Smart]*) con tags técnicos, **sin mostrar precios al público**, más banner CTA para clientes activos.
4. **Servicios (`ServicesSection.tsx`):** Layout 50/50 con galería multimedia de taller/stock + 4 servicios numerados.
5. **Envíos (`ShippingCoverageSection.tsx`):** Mapa regional estilizado destacando **Envíos sin cargo en SALTA Y JUJUY**.
6. **App SMART (`AppSmartShowcaseSection.tsx`):** Sección protagonista oscura con mockup de alta fidelidad **Computadora + Teléfono**, stepper de 4 pasos, CTA gigante `INGRESAR A SMART →` y enlace secundario de alta.
7. **Quiero ser cliente (`BecomeClientSection.tsx`):** Sello destacado *"Venta exclusiva a ópticas. No realizamos venta al público."* + formulario de 7 campos con máscara de `CUIT` y `leadSubmission.service.ts` desacoplado.
8. **Nosotros (`AboutUsSection.tsx`):** Historia, Misión, Visión, 5 Valores y manifiesto *"Crecemos cuando nuestros clientes crecen"*.
9. **Contacto + WhatsApp Flotante (`ContactSection.tsx`, `FloatingWhatsApp.tsx`):** Datos B2B configurables, Google Maps, botones `WhatsApp` / `Cómo llegar` y botón flotante permanente.

---

## 3. Estructura de Carpetas Propuesta

- `src/config/`: `siteConfig.ts`, `brandTokens.ts`
- `src/types/`: `smartOptical.types.ts`
- `src/data/`: `catalog.data.ts`, `content.data.ts`
- `src/services/`: `leadSubmission.service.ts`
- `src/components/layout/`: `IntroCurtain.tsx`, `Navbar.tsx`, `Footer.tsx`, `FloatingWhatsApp.tsx`
- `src/components/sections/`: 9 secciones modulares independientes
- `src/components/ui/`: `SmartOpticalLogo.tsx`, `Button.tsx`, `SectionHeader.tsx`, `AppMockupStage.tsx`
