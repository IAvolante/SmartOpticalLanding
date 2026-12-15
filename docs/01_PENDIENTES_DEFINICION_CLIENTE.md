# 01. Agenda de Revisión y Pendientes con Solana — Landing SMART OPTICAL

> **Estado actual del proyecto (`14/12/2026`):**  
> - ✅ Estructura completa construida (Intro + Menú + Secciones 1 a 9 + WhatsApp flotante) 100% fiel al documento de Solana.  
> - ✅ Logo oficial vectorial 1:1 extraído del PDF original e integrado.  
> - ✅ Paleta oficial aplicada (`Smart Yellow #FFF200` + `Negro Carbón #09090B` + `Piedra Clínica #F4F4F5`).  
> - ✅ Validador matemático real de **CUIT (Módulo 11 AFIP/ARCA)** funcionando en el formulario B2B.

---

## 1. Validación Visual y Estructura en Vivo
- [ ] **Aprobación general de look & feel B2B:** Recorrer juntos la intro con el logo + video, el menú fijo, el tamaño protagonista de `¿POR QUÉ SMART?` y el tono industrial/moderno diferenciado de Óptica Profesional.
- [ ] **Posición de la sección `NOSOTROS`:** En el menú superior figura 2° (`Inicio | Nosotros | Productos...`), pero en el documento está numerada como `8. NOSOTROS` (antes de Contacto). Confirmar si queda en el bloque 8 (recomendado comercialmente) o si prefiere subirla.

---

## 2. Destino del Formulario "Quiero ser cliente" (Sección 7) — *Prioridad Alta*
- [ ] **¿A dónde enviamos cada solicitud de apertura de cuenta (`Óptica + CUIT validado + Contacto`)?**
  - **Opción A (Recomendada):** Guardar automáticamente en un **Google Sheets de Altas B2B** + aviso/mensaje al **WhatsApp comercial B2B** o mail.
  - **Opción B:** Envío directo por correo electrónico a una casilla de altas de Smart Optical.
- [ ] **Mensaje post-envío y validación:** Confirmar qué plazo estimado de respuesta mostramos en pantalla al enviar el formulario (ej. *24 hs hábiles*) y si piden constancia de habilitación/CUIT por WhatsApp al contactarse.

---

## 3. Plataforma de Pedidos y Sección 6 (`App SMART`)
- [ ] **URL oficial de pedidos hoy:** Confirmar que todos los botones `HACER UN PEDIDO` e `INGRESAR A SMART →` apunten por ahora a `https://vistock.com.ar/smartoptical/ino/` (hasta el lanzamiento de *Smart Optical 2.0*) o si tienen otro subdominio.
- [ ] **Paso 1 (*"1. Descargá la app"* vs. Acceso Web):** Confirmar si hoy tienen una App en tiendas/APK o si las ópticas ingresan por navegador web desde celular y PC. *(Si es web, sugerir cambiar el texto a "1. Ingresá desde tu celular o PC" para no confundir a ópticas que busquen la app en Play Store / App Store).*
- [ ] **Validación de Mockups (Computadora + Teléfono):** Confirmar si aprueban los mockups interactivos actuales sincronizados con los 4 pasos.

---

## 4. Material Audiovisual Real del Laboratorio (Para reemplazar videos de muestra)
- [ ] **Video real para el Hero (Sección 1):** Definir grabación/entrega del clip horizontal corto (10–20 s, sin audio) mostrando máquinas calibradoras, cristales, gavetas de stock y equipo trabajando en SMART.
- [ ] **Fotos / videos reales del Stock (Sección 4 — Servicios):** Entregar fotos o clips reales de las estanterías de cristales terminados y preparación de pedidos para reemplazar los videos demostrativos actuales.

---

## 5. Tres Precisiones Comerciales (Productos, Calibrado y Envíos)
- [ ] **Sección 3 (`Productos`):**
  - Revisar que los **19 nombres de cristales** estén escritos exactamente como los comercializan.
  - Definir si prefieren dejar solo los nombres limpios (como está hoy) o agregar **1 renglón breve** que diferencie las 5 líneas multifocales propias (*Smart AI Lens, Smart Advanced, Smart Free, Smart New, Smart Efficience*).
  - Confirmar si la web queda **100% enfocada en Cristales y Laboratorio** o si quieren mencionar también *Armazones, Lentes de Contacto y Líquidos*.
- [ ] **Alcance del `"Calibrado sin cargo"`:** Confirmar si aplica a todo tipo de armazón pidiendo por la App o si conviene aclarar alguna condición puntual.
- [ ] **Sección 5 (`Envíos sin cargo en SALTA Y JUJUY`):** Consultar si atienden también ópticas de otras provincias del NOA (*Tucumán, Catamarca, Santiago del Estero*) y si quieren agregar una nota breve de envíos al resto de la región.

---

## 6. Datos Exclusivos B2B de Contacto, Mapa y Dominio (Sección 9)
*(Hoy `site.config.ts` tiene datos provisorios tomados de Óptica Profesional que debemos reemplazar por los reales de SMART OPTICAL)*:
- [ ] **Dirección y Google Maps:** ¿Publicamos la dirección exacta del laboratorio con pin en el mapa, o prefieren mostrar zona / Salta Capital para evitar que vayan consumidores finales de la calle buscando una óptica minorista?
- [ ] **WhatsApp exclusivo B2B** (para el botón flotante y botón de Contacto).
- [ ] **Teléfono fijo, Email oficial (`...@smartoptical...`) y Horarios reales del laboratorio.**
- [ ] **Dominio propio definitivo** (ej. `smartoptical.com.ar` + acceso DNS) y confirmar si llevará **Meta Pixel / Analytics** propios.
