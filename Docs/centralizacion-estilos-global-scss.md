# Centralización de Estilos en `src/global.scss`

**Fecha:** 2026-11-30  
**Rama:** `refactor/ia-20260727`  
**Objetivo:** Consolidar la arquitectura de estilos de la aplicación Angular + Ionic en `src/global.scss` garantizando cero regresiones visuales ni cambios de comportamiento en web y móvil.

---

## 1. Estructura resultante en `src/global.scss`

El archivo `src/global.scss` quedó organizado en cuatro secciones claramente delimitadas tras las importaciones base de `@ionic/angular/css/*`:

1. **Tokens, variables y mixins reutilizables:**
   - Se conservaron los custom properties originales en `:root` (`--white`, `--black`, `--very-light-pink`, `--text-input-field`, `--hospital-green`, `--mn`, `--sm`, `--md`, `--lg`, `--xlg`, `--vidh1`, `--vidw1`).
   - Se extrajeron tokens semánticos para colores repetidos: `--nutra-gold`, `--nutra-amber`, `--nutra-cream`, `--nutra-red`, `--nutra-lavender`, `--nutra-dialog-bg`, `--nutra-rosy`, `--nutra-border-subtle`, `--nutra-glow-cyan`.
   - Se definieron mixins reutilizables (`nutra-init-btn-base`, `nutra-credits-base`, `carousel-box-config`, `carousel-slide-config`, `carousel-slide-img`, `media-list-page`) para eliminar duplicación manteniendo los valores originales por breakpoint y vista.
2. **Estilos base y tipografía global:** Regla base de `body`.
3. **Componentes compartidos y overrides controlados de Ionic:** Layouts transversales (`.grl-info`, `.login-data`, `.cap-page`, `.mis-videos`, `.title-app`, `.credits`, `.credits1`), botones (`.init-button1`, `.init-button`, `.play-button`), reglas globales heredadas de `div ion-content` y `@media` globales.
4. **Estilos específicos por componente/página (con scoping seguro):**
   - `app-root` (menú lateral `ion-menu.md` / `ion-menu.ios`, `ion-note`, `ion-item.selected`, `.main-page`)
   - `app-loader` (`.main-container`, `.login-images`, `.imagen-reducida` y sus `@media`)
   - `app-carousel` (`@keyframes carousel-billboard-rotate`, `.rotonda`, `.billboard`, `.box` en `315px`, `768px`, `1024px` y `landscape`)
   - `app-docdishes` (`.info-button`, `.info-inside`, y `.grl-info` / `.space-fill` / `.space-fill1` en `landscape`)
   - `app-podcast` (`.grl-info` con `media-list-page(5px)`)
   - `app-videos` (`.video-act`, `.mis-videos` en `<= 640px` y `.grl-info` con `media-list-page(2px)`)

---

## 2. Decisiones de cascada y especificidad

- **Sin `:host`, `::ng-deep` ni overlays programáticos:** No existían reglas `:host` ni `::ng-deep` en el proyecto; los diálogos nativos `<dialog class="info-inside">` de `DocdishesPage` quedaron acotados bajo `app-docdishes`.
- **Aislamiento de `.grl-info` en `app-docdishes`:** Su regla `flex-direction: row` en `landscape` quedó acotada a `app-docdishes .grl-info` para evitar colisión con otras vistas que también usan `.grl-info`.
- **Preservación de especificidad en `app-podcast` y `app-videos`:** Bajo `ViewEncapsulation.Emulated`, el atributo `[_ngcontent-*]` otorgaba especificidad `(0, 1, 1)` frente a `div ion-content ion-list ion-item` `(0, 0, 4)` y los `@media (max-width: 640px)` globales `(0, 0, 1)`. Al trasladarlas a ámbito global se usó la cadena `.grl-info > ion-content > ion-list > ion-item > ion-thumbnail` bajo `app-podcast` y `app-videos` (`(0, 1, 2)` a `(0, 1, 5)`), manteniendo exactamente el mismo resultado sin recurrir a `!important`.

---

## 3. Archivos modificados y eliminados

- **Actualizado:** `src/global.scss`
- **`styleUrls` removido en:**
  - `src/app/app.component.ts`
  - `src/app/pages/carousel/carousel.page.ts`
  - `src/app/pages/docdishes/docdishes.page.ts`
  - `src/app/pages/loader/loader.page.ts`
  - `src/app/pages/pcplayback/pcplayback.page.ts`
  - `src/app/pages/podcast/podcast.page.ts`
  - `src/app/pages/videoplayback/videoplayback.page.ts`
  - `src/app/pages/videos/videos.page.ts`
- **Archivos `.scss` locales eliminados:**
  - `src/app/app.component.scss`
  - `src/app/pages/carousel/carousel.page.scss`
  - `src/app/pages/docdishes/docdishes.page.scss`
  - `src/app/pages/loader/loader.page.scss`
  - `src/app/pages/pcplayback/pcplayback.page.scss`
  - `src/app/pages/podcast/podcast.page.scss`
  - `src/app/pages/videoplayback/videoplayback.page.scss`
  - `src/app/pages/videos/videos.page.scss`
- **Intactos por solicitud:** Todos los `.html` y los archivos copia no referenciados (`src/app/pages/docdishes/docdishes.page copy.html`, `src/app/pages/docdishes/docdishes.page copy.scss`).

---

## 4. Validación ejecutada

- `npx ng build --configuration development` (Etapa 1): exitoso (`styles.css` 74.39 kB, código `0`).
- `npx ng build` (Etapa 2, producción): exitoso (`styles.2e8f1c78eee1dc66.css` 57.88 kB, código `0`, sin errores ni advertencias).
- **Pendiente de revisión manual:** Verificación visual en navegador emulando dispositivos móviles (según `AGENTS.md`).
