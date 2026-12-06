# Refactorización UX/UI Mobile-First en `docdishes`

**Fecha:** 2026-12-06  
**Rama:** `refactor/ia-20260727`  
**Objetivo:** Aplicar la especificación `RefactorInfo` sobre la página `docdishes` para estructurar la guía del plato saludable en 3 bloques temáticos con divulgación progresiva, enfoque Mobile-First, estilos centralizados en `src/global.scss` y preservación absoluta de la paleta de colores y textos originales.

---

## 1. Cambios realizados

### 1.1 Lógica en `src/app/pages/docdishes/docdishes.page.ts`
- Se definieron el tipo `BloqueContenido` (`'base' | 'grupos' | 'adicionales'`) y las interfaces `BloqueOpcion` e `ItemContenido`.
- Se incorporó el estado reactivo `bloqueActivo: BloqueContenido = 'base'` (activo por defecto en el bloque base) junto con los métodos públicos `seleccionarBloque(bloque)` y `onSegmentChange(event)`, documentados con JSDoc (`@example`).
- Se organizaron los textos originales íntegros en los arreglos tipados `bloques`, `contenidoBase`, `gruposAlimentos` (`GRUPO - 1` a `GRUPO - 6`) y `elementosAdicionales` (`Agua` y `Ejercício`), reemplazando los estados `open01..open10` y métodos `showDialog1..10` / `returnDialog`.
- Se mantuvieron `returnCarousel()` e `returnInicio()` apoyados en el helper privado `navigateWithDelay` y `inject(Router)`.

### 1.2 Plantilla en `src/app/pages/docdishes/docdishes.page.html`
- Se eliminaron los `<br>` estructurales, el contenedor rígido `.grl-info` / `.login-data` (`17vh`) y los `<dialog class="info-inside">` posicionados absolutamente.
- Se adoptó `<ion-content color="dark" class="nutra-doc-content" [scrollY]="true">` con `.nutra-doc-shell`.
- **Nivel 1 (Selector de Bloques):** `ion-segment` superior con los 3 bloques (`Información base del contenido`, `Grupos de Alimentos`, `Elementos Adicionales`), etiquetas multilínea sin truncado y áreas táctiles `>= 44x44px`.
- **Nivel 2 (Vista de Profundización con `@switch (bloqueActivo)`):**
  - Bloque 1 (`base`): tarjeta `ion-card` con la insignia `Contexto`, título `Sensibilización / Guía` y sus dos párrafos completos.
  - Bloque 2 (`grupos`): `ion-accordion-group` con los 6 grupos (`GRUPO - 1` a `GRUPO - 6`) para expandir únicamente el grupo seleccionado y evitar scroll infinito.
  - Bloque 3 (`adicionales`): tarjetas `ion-card` independientes para `Agua` y `Ejercício`.
- Se conservó la barra inferior de navegación con `.init-button1` (`Retornar ?` e `Inicio`) y `ion-ripple-effect`.
- Se mantuvieron intactos los archivos copia no referenciados (`docdishes.page copy.html`, `docdishes.page copy.scss`).

### 1.3 Estilos centralizados en `src/global.scss`
- Se actualizó la sección `/* --- app-docdishes (DocdishesPage) --- */` directamente en `src/global.scss` (sin crear `.scss` local en la página).
- Se reutilizaron exclusivamente tokens y colores ya definidos en `src/global.scss` (`--black`, `--nutra-cream`, `--nutra-gold`, `--nutra-lavender`, `--nutra-border-subtle`, `#b0a4a4`, `#ddd`, `rgba(235, 6, 6, 0.2)`), preservando el fondo negro del contenedor.
- Se aplicaron márgenes laterales consistentes (`1rem` / `16px`), prevención de desbordamiento horizontal (`overflow-x: hidden`), `white-space: normal` y especificidad segura frente a las reglas globales de `@media (max-width: 640px)`.

---

## 2. Validación ejecutada

- `npx eslint "src/app/pages/docdishes/docdishes.page.ts" "src/app/pages/docdishes/docdishes.page.html"` (con `ESLINT_USE_FLAT_CONFIG=false`): exitoso (código `0`, sin errores).
- `npx ng build` (producción): exitoso tras la última edición (`styles.71fc84c05a37eeed.css` 72.80 kB, `pages-docdishes-docdishes-module` 10.72 kB, código `0`, sin errores).
- **Pendiente de revisión manual:** Verificación visual en navegador emulando dispositivos móviles (según `AGENTS.md`).
