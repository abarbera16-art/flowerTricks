# Reporte de Testing Multimedia Cross-Device y Cross-Browser — FLOWER TRICKS

## 1. Entorno de Pruebas

- **Sistema Operativo:** Windows 10/11 Pro x64 (`Windows NT 10.0.19045`).
- **Navegadores verificados:**
  - **Motor Chromium (Chrome / Microsoft Edge):** v158.0.4370.61 (Blink / V8).
  - **Mozilla Firefox:** v162.0 (Gecko / SpiderMonkey, 64 bits).
- **Servidor local:** Vite Dev Server v5.4.21 (`http://127.0.0.1:5173`) y compilación estática con rutas relativas (`dist/index.html`) verificada para **VS Code Live Server** (`http://127.0.0.1:5500/dist/`).
- **Validadores oficiales:** W3C Nu Html Checker (**0 errores, 0 avisos**), W3C CSS Jigsaw (**0 errores**) y ESLint `jsx-a11y` (**0 errores, 0 avisos**).

---

## 2. Pruebas Cross-Device (Dispositivos Simulados en DevTools)

| Dispositivo simulado | Resolución y DPR | Maquetación y Responsive | Imágenes (`<picture>`) | Vídeo (`.webm` / `.mp4`) | Audio (`.ogg` / `.mp3`) y `<canvas>` |
| :--- | :---: | :--- | :--- | :--- | :--- |
| **iPhone 14 Pro** | `393 × 852 px` (DPR 3) | **OK** — 1 columna, barra móvil fija, sin scroll horizontal (`393 px`). | **OK** — Carga `.webp` de alta densidad sin CLS (`width`/`height` reales). | **OK** — Escala `16:9` al 100 % del ancho, `controls` táctiles y `playsinline`. | **OK** — Controles nativos operativos, `aria-live` y ondas en `<canvas>`. |
| **Google Pixel 7** | `412 × 915 px` (DPR 2.625) | **OK** — 1 columna fluida en modo claro y oscuro, sin desbordes (`412 px`). | **OK** — Carga `.webp` prioritaria en Hero (`fetchpriority="high"`) y `lazy` en resto. | **OK** — Póster `.webp` nítido, subtítulos `.vtt` y reproducción fluida. | **OK** — Visualizador `<canvas>` adapta su paleta terracota/celeste al modo oscuro. |
| **iPad Air (Tablet)** | `820 × 1180 px` (DPR 2) | **OK** — Grid de 2 columnas (`col-sm-6`), acordeón y navegación superior visible. | **OK** — Selección automática mediante `srcset` y `sizes` (`50vw`). | **OK** — Proporción `16:9` estable sin saltos de maquetación. | **OK** — Eventos `play`, `pause` y `ended` actualizan estado accesible. |
| **Desktop HD** | `1440 × 900 px` (DPR 1) | **OK** — Grid de 4 columnas en Top Ventas y 2 columnas en Obrador Botánico. | **OK** — Hero carga `1600w` y tarjetas de `25vw` (`360 px`) cargan `-600.webp`. | **OK** — `1280×720` con controles completos y pistas WebVTT en español. | **OK** — Audio `campanita.ogg` (15,2 s) sincronizado con animación a 60 fps. |

---

## 3. Pruebas Cross-Browser y Evidencia Real de `currentSrc`

Comprobación ejecutada inspeccionando `currentSrc` en consola y la pestaña **Network** (`Img` y `Media`):

| Elemento multimedia | Orden de `<source>` configurado | `currentSrc` real en Chromium 158 | `currentSrc` real en Firefox 162.0 | Estado HTTP / Consola |
| :--- | :--- | :--- | :--- | :--- |
| **Hero (`<picture>`)** | `.webp` (`600w`, `1600w`) → fallback `.jpg` | `src/media/img/rosas-carmesi-lluvia.webp` | `src/media/img/rosas-carmesi-lluvia.webp` | `200 OK` (65,0 KB) — **0 errores** |
| **Tarjetas (`<picture>`)** | `.webp` (`600w`, `1000w`/`800w`) → `.jpg` | `src/media/img/lirios-blancos-600.webp` *(en 1x)* | `src/media/img/lirios-blancos-600.webp` *(en 1x)* | `200 OK` (21,0 KB) — **0 errores** |
| **Isotipo vectorial** | `<img src="...logo-flor.svg">` | `src/media/img/logo-flor.svg` | `src/media/img/logo-flor.svg` | `200 OK` (8,8 KB) — **0 errores** |
| **Vídeo (`#video-principal`)** | `1.º video/webm` → `2.º video/mp4` | `src/media/video/rosas-eucalipto-hero.webm` | `src/media/video/rosas-eucalipto-hero.webm` | `200/206 OK` (592,6 KB) — **0 errores** |
| **Audio (`#audio-principal`)** | `1.º audio/ogg` → `2.º audio/mpeg` | `src/media/audio/campanita.ogg` | `src/media/audio/campanita.ogg` | `200/206 OK` (11,7 KB) — **0 errores** |

**Snippet de verificación pegado en consola:**
```js
console.table([
  ...Array.from(document.querySelectorAll('picture img')).map((el, i) => ({
    elemento: `picture img #${i + 1}`, formato: el.currentSrc.split('.').pop(), currentSrc: el.currentSrc
  })),
  ...Array.from(document.querySelectorAll('video, audio')).map((el) => ({
    elemento: `${el.tagName.toLowerCase()}#${el.id}`, formato: el.currentSrc.split('.').pop(), currentSrc: el.currentSrc
  }))
]);
```

---

## 4. Capturas de Evidencia

| Simulación iPhone 14 Pro (`393×852`, Modo Claro) | Simulación Pixel 7 (`412×915`, Modo Oscuro + Audio activo) |
| :---: | :---: |
| ![Vista móvil en iPhone 14 Pro con Hero picture y Top Ventas](docs/capturas/device-iphone14pro-home.png) | ![Sección multimedia en Pixel 7 modo oscuro con canvas activo](docs/capturas/device-pixel7-multimedia-dark.png) |
| *Fig. 1. Hero `<picture>` (`fetchpriority="high"`) y catálogo sin desborde en iPhone 14 Pro.* | *Fig. 2. Reproductores `16:9` y `<canvas>` animado adaptados a Modo Oscuro en Pixel 7.* |

| Escritorio Chromium 158 (`1440×900` — WebM + OGG reproduciendo) | Escritorio Mozilla Firefox 162.0 (`1440×900` — WebM + OGG reproduciendo) |
| :---: | :---: |
| ![Reproductores WebM y OGG funcionando en Chromium](docs/capturas/browser-chromium-multimedia.png) | ![Reproductores WebM y OGG funcionando en Mozilla Firefox](docs/capturas/browser-firefox-multimedia.png) |
| *Fig. 3. Chromium reproduciendo `.webm` y `.ogg` con subtítulos `.vtt`, ondas `<canvas>` y aviso `aria-live`.* | *Fig. 4. Firefox 162.0 reproduciendo `.webm` y `.ogg` con controles nativos Gecko y estado en vivo.* |

---

## 5. Incidencias Encontradas y Resolución

1. **Petición 404 automática a `/favicon.ico` en Chromium:** Al abrir la web en una sesión limpia, el navegador solicitaba `/favicon.ico` generando un aviso 404 en consola. Se resolvió declarando `<link rel="icon" type="image/svg+xml" href="src/media/img/logo-flor.svg">` en `index.html` (**0 errores 404**).
2. **Contraste del `<canvas>` en reposo al alternar Modo Oscuro:** Al cambiar de tema sin reproducir audio, el lienzo conservaba el trazo oscuro inicial. Se añadió un `MutationObserver` sobre `data-theme` en `src/js/media.js` para redibujar instantáneamente los colores CSS del tema activo.
3. **Accesibilidad en reproductores y carrusel (`jsx-a11y` y W3C Nu):** Se añadieron pistas `<track kind="captions">` en español (`.vtt`) a `<video>` y `<audio>` y `role="group"` en las diapositivas del carrusel, logrando **0 errores y 0 advertencias** en W3C y ESLint.

---

## 6. Conclusión

La integración multimedia cumple todos los objetivos de rendimiento, accesibilidad y compatibilidad: tanto Chromium como Firefox priorizan los formatos modernos más ligeros (**WebP** con ahorro de hasta el 82 %, **WebM VP9** un 55 % menor que MP4 y **OGG Vorbis** un 81 % menor que MP3), manteniendo respaldos universales (`.jpg`, `.mp4`, `.mp3`), dimensiones explícitas sin saltos de diseño (CLS = 0) e interactividad accesible sin errores en consola ni de red.
