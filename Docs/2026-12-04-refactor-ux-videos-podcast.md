# Refactorización UX/UI Mobile-First en `videos` y `podcast`

**Fecha:** 2026-12-04  
**Rama:** `refactor/ia-20260727`  
**Objetivo:** Rediseñar las páginas `videos` y `podcast` con enfoque Mobile-First, reproductor superior sticky 16:9 en línea, ergonomía táctil (`>= 44px`), fidelidad estricta de paleta y estilos centralizados en `src/global.scss`.

---

## 1. Cambios realizados

### 1.1 Estilos centralizados en `src/global.scss`
- Se reemplazó `@mixin media-list-page` por `@mixin nutra-media-page-styles` aplicado exclusivamente bajo `app-podcast` y `app-videos`.
- Se eliminó el doble scroll anidado y los saltos de ancho/alto provocados por los selectores globales en `@media (max-width: 640px)` mediante clases específicas (`.nutra-media-content`, `.nutra-media-shell`, `.nutra-media-list`, `.nutra-media-item`, `.nutra-media-thumb`, `.nutra-media-label`).
- Se agregó el contenedor sticky `.nutra-sticky-player` y `.nutra-player-frame` con relación de aspecto `16 / 9` responsiva para `<youtube-player>`, cambiando a `position: static` en orientación horizontal compacta (`max-height: 450px`) para no bloquear la vista.
- Se garantizaron áreas táctiles mínimas de `44x44px` en las tarjetas (`ion-item[button="true"]`), botón de cierre (`.nutra-player-close`), insignia/botón de reproducción (`.nutra-media-play-pill`) y botones de navegación (`.nutra-media-actions .init-button1`).
- Se conservaron únicamente los tokens y colores originales de las páginas (`--black`, `--white`, `--ion-color-dark*`, `--nutra-cream`, `--nutra-gold`, `--nutra-red`, `#b0a4a4`, `--nutra-border-subtle`, `#ddd`, `rgba(235, 6, 6, 0.2)`).
- Se confirma que no existen archivos `.scss` locales en `src/app/pages/videos/` ni en `src/app/pages/podcast/`.

### 1.2 Página `videos` (`src/app/pages/videos/`)
- `videos.page.html`: Eliminados los `<br>` estructurales, la envoltura `<div class="grl-info">` externa a `<ion-content>` y los atributos `style="..."` inline. Se incorporó el reproductor superior sticky con `<youtube-player>`, tarjetas táctiles interactivas con indicador visual activo (`Viendo` / `Play`), `ion-ripple-effect` y navegación inferior accesible.
- `videos.page.ts`: Refactorizado con `inject(Router)`, métodos `selectVideo`, `clearSelectedVideo`, `isVideoSelected`, `returnCarousel`, `returnInicio`, `goToDetailsPage` y `getVideos` documentados con JSDoc (`@example`), límite de complejidad por función (`<= 30` líneas) y eliminación de `gotoVideoPB` sin uso.

### 1.3 Página `podcast` (`src/app/pages/podcast/`)
- `podcast.module.ts`: Importado `YouTubePlayerModule` para habilitar la reproducción en línea en `PodcastPage`.
- `podcast.page.html`: Aplicado el mismo patrón visual y táctil centralizado que en `videos`, con reproductor superior sticky, títulos con ajuste multilínea sin desbordamiento horizontal y estado activo (`Sonando` / `Play`).
- `podcast.page.ts`: Refactorizado con `inject(Router)`, métodos `selectPodcast`, `clearSelectedPodcast`, `isPodcastSelected`, `returnCarousel`, `returnInicio`, `goToDetailsPage` y `getPc` documentados con JSDoc (`@example`) y helper privado `navigateWithDelay`.

---

## 2. Validación ejecutada

- `ng lint` (con `ESLINT_USE_FLAT_CONFIG=false`) sobre `src/app/pages/videos/**` y `src/app/pages/podcast/**`: exitoso (`All files pass linting.`).
- `npx ng build` (producción): exitoso tras la última edición (`styles.b40eb52d3f3d8c33.css` 68.07 kB, código `0`, sin errores).
- **Pendiente de revisión manual:** Validación visual en navegador emulando dispositivos móviles (según `AGENTS.md`).
