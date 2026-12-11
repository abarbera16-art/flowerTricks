# FLOWER TRICKS — Floristería Online & E-Commerce Botánico

Plataforma e-commerce y landing page de floristería de autor desarrollada con **React 18**, **Vite 5**, **Bootstrap 5.3** y arquitectura modular **Sass (SCSS)** bajo metodología **BEM** (*Block, Element, Modifier*). Integra un sistema multimedia 100 % responsivo y accesible con imágenes `<picture>` multirresolución (**WebP + respaldo JPG**), reproductores nativos de **vídeo (WebM + respaldo MP4)** y **audio (OGG + respaldo MP3)** con subtítulos **WebVTT**, visualizador en `<canvas>` controlado mediante **JavaScript externo (`defer`)**, compatibilidad verificada cross-device/cross-browser y contraste matemático WCAG 2.1 AA/AAA.

---

## 🎬 Integración Multimedia Responsiva y Tabla de Formatos (Práctica 4)

Todos los recursos finales optimizados se alojan exclusivamente bajo rutas relativas en `src/media/` (`img/`, `video/` y `audio/`) con nombres normalizados en minúsculas y `kebab-case`:

| Tipo de recurso | Formato principal (1.ª opción) | Formato de respaldo (Fallback) | Implementación HTML / JS | Ventaja técnica lograda |
| :--- | :--- | :--- | :--- | :--- |
| **Fotografías de catálogo, Hero y banners (8 imágenes)** | **WebP** (`image/webp`) en 2 tamaños (`600w` y nativo `800w`/`1000w`/`1600w`) | **JPEG** (`image/jpeg`) con dimensiones idénticas | `<picture>` + `<source srcset="..." sizes="..." type="image/webp">` + `<img width="..." height="...">` | Reducción del 35 %–82 % de peso, `CLS = 0`, `fetchpriority="high"` en LCP y `loading="lazy"` en el resto. |
| **Isotipo e iconografía UI** | **SVG vectorial** (`logo-flor.svg` e iconos `<svg>` inline) | Nativo universal HTML5 | `<img src="src/media/img/logo-flor.svg">` y `<svg aria-hidden="true">` | Escalado infinito sin pixelación (8,8 KB) y adaptación automática a `currentColor` en modo claro/oscuro. |
| **Vídeo del taller (`1280×720`, 10 s)** | **WebM VP9** (`video/webm`, **592,6 KB**) | **MP4 H.264** (`video/mp4`, **1.316,8 KB**) + enlace de descarga | Diapositiva 2 del Hero (`autoplay muted playsinline` con control circular propio) y vista *Media* (`<video controls preload="metadata" playsinline poster="...">`) + `<track kind="captions">` | El navegador prioriza `.webm` (-55 % frente al `.mp4`), con controles nativos en *Media* y reproducción fluida en el Hero. |
| **Audio ambiental (15,26 s) y SFX** | **OGG Vorbis** (`audio/ogg`, **11,7 KB**) | **MP3** (`audio/mpeg`, **63,8 KB**) + enlace de descarga | Vista *Media* (`<figure class="media-audio">` + `<audio id="audio-principal" controls>`), `src/js/media.js` y botón global de silencio en el carrusel | Ahorro del 81,6 % en OGG; eventos `play`, `pause` y `ended` actualizan `aria-live="polite"` y animan `<canvas>`, con silencio global persistente. |

---

## 🚀 Puesta en Marcha (Vite y VS Code Live Server)

### Prerrequisitos
- **Node.js:** v20.19.0 o superior.
- **npm:** v10 o superior.

### Opción A — Servidor de desarrollo con Vite (recomendado durante el desarrollo)

1. **Instalar dependencias:**
   ```bash
   npm install
   ```
2. **Levantar servidor local con recarga instantánea:**
   ```bash
   npm run dev
   ```
   Abre la URL indicada en terminal (por defecto `http://localhost:5173`).

### Opción B — Ejecución con la extensión *Live Server* de VS Code

Dado que la interfaz utiliza componentes **React (`.jsx`)** y hojas **Sass (`.scss`)**, los navegadores necesitan la versión compilada en HTML/CSS/JS estándar que Vite genera en `dist/` con rutas relativas (`base: './'`):

1. **Generar la compilación estática con rutas relativas y copia de `src/media/`:**
   ```bash
   npm run build
   ```
2. **Abrir con Live Server:**
   En VS Code, haz clic derecho sobre **`dist/index.html`** → **«Open with Live Server»** (puerto `5500`). Todas las rutas relativas (`src/media/img/...`, `src/media/video/...`, `src/media/audio/...` y `src/js/media.js`) cargan directamente con estado `200 OK`.

### Comandos de Calidad y Verificación

- **Linter estático (ESLint + `jsx-a11y`, límite 0 avisos):** `npm run lint`
- **Comprobación de formato (Prettier):** `npm run check-format`
- **Verificación de catálogo y contraste WCAG:** `node scripts/verify.js`

---

## 📂 Estructura del Repositorio

```text
flowerTricks/
├── .eslintrc.cjs
├── .gitignore
├── .prettierignore
├── .prettierrc
├── index.html                        # HTML5 raíz (lang="es", favicon SVG, media.js diferido)
├── LICENCIAS.md                      # Autoría, licencias y comparativa de optimización
├── package.json
├── README.md
├── TESTING.md                        # Reporte cross-device y cross-browser (Práctica 4)
├── TESTING.pdf                       # Versión PDF exportada del reporte (máx. 2 páginas)
├── vite.config.js                    # Configuración con base relativa './' y copia de src/media
├── docs/
│   ├── capturas/                     # Evidencias iPhone 14 Pro, Pixel 7, Chromium y Firefox 162
│   ├── w3c-css.png
│   ├── w3c-html.png
│   └── w3c-react.png
├── media-bruto/                      # Recursos originales sin optimizar (muestra comparativa)
├── public/
│   └── fonts/
│       └── Lostar.ttf                # Tipografía local de marca
├── scripts/
│   └── verify.js                     # Auditoría matemática de catálogo y contraste WCAG
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── components/
    │   ├── CartView.jsx
    │   ├── Footer.jsx                # Pie con acordeón móvil y columna "Media" a la derecha de "Síguenos"
    │   ├── Header.jsx                # Cabecera centrada en el eje real con CSS Grid (1fr auto 1fr)
    │   ├── HeroCarousel.jsx          # Carrusel Hero con <picture>, vídeo autoplay y silencio global
    │   ├── MediaView.jsx             # Vista clickable "Media" (vídeo controls, audio controls y canvas)
    │   ├── MobileBottomNav.jsx
    │   ├── ProductCard.jsx
    │   ├── ProductDetailView.jsx
    │   ├── ResponsivePicture.jsx     # Componente <picture> con srcset WebP + respaldo JPG
    │   └── SidebarMenu.jsx
    ├── data/
    │   └── mockData.js               # Catálogo y dimensiones reales de cada imagen
    ├── js/
    │   └── media.js                  # Interactividad externa Vanilla JS (play/pause/ended + canvas)
    ├── media/
    │   ├── audio/                    # campanita (.ogg/.mp3/.vtt) + 4 efectos UI (.ogg/.mp3)
    │   ├── img/                      # 8 fotos (.webp, -600.webp y .jpg) + logo-flor.svg
    │   └── video/                    # rosas-eucalipto-hero (.webm, .mp4 y .vtt)
    ├── scss/
    │   ├── abstracts/                # _fonts.scss, _mixins.scss, _variables.scss
    │   ├── components/               # Parciales BEM (_hero, _media-view, _footer, _cart, etc.)
    │   └── main.scss                 # Punto de entrada Sass y reglas base img/picture
    ├── utils/
    │   └── soundEffects.js
    └── vanilla/
        └── authVanilla.js
```

---

## 📋 Justificación Técnica de Accesibilidad, Semántica y Contraste WCAG 2.1

- **Jerarquía HTML5 semántica:** `<header>`, `<aside>`, `<main>` con un único `<h1>`, `<section>`, `<article>`, `<figure>` / `<figcaption>` y `<footer>`, sin estilos inline ni atributos `onclick` en el HTML.
- **Regiones vivas y accesibilidad multimedia:** Avisos dinámicos con `role="status"` y `aria-live="polite"`, pistas `<track kind="captions">` en español, `<canvas aria-hidden="true">` respetuoso con `prefers-reduced-motion: reduce` y foco perimetral visible (`--ft-focus`).

| Elemento / Combinación | Primer Plano | Fondo | Ratio Calculado | Nivel WCAG |
|---|---|---|---|---|
| **Texto de Botón CTA** (`--ft-on-accent` sobre celeste) | `#1A1A1A` | `#76B5C5` | **7.61 : 1** | **AAA** |
| **Texto de Botón CTA (Hover)** | `#1A1A1A` | `#5CA2B4` | **6.04 : 1** | **AA** |
| **Texto de Badge** (`--ft-on-brand` sobre terracota) | `#1A1A1A` | `#D48C84` | **6.53 : 1** | **AA** |
| **Logo y Estado Multimedia Claro** (`--ft-brand-color-text`) | `#A9594F` | `#FFFDF9` | **4.89 : 1** | **AA** |
| **Logo y Estado Multimedia Oscuro** | `#E29D96` | `#18181A` | **8.02 : 1** | **AAA** |
| **Texto Principal en Modo Claro** | `#1A1A1A` | `#FFFDF9` | **17.13 : 1** | **AAA** |
| **Texto Principal en Modo Oscuro** | `#F5F3EF` | `#18181A` | **16.00 : 1** | **AAA** |

---

## 📊 Resultados Reales de Validación

- **Validador W3C HTML5 (*Nu Html Checker*):** **0 errores, 0 advertencias** (tanto en `index.html` como en el DOM completo renderizado con `<picture>`, `<video>`, `<audio>`, `<track>` y `<canvas>`).
- **Validador W3C CSS (*Jigsaw*):** **0 errores de sintaxis**.
- **ESLint (`--max-warnings 0`):** **0 errores, 0 avisos**.
- **Prettier:** **100 %** de los archivos alineados con las reglas de estilo (indentación de 2 espacios).
- **Testing Cross-Device / Cross-Browser:** Verificado en **Chromium 158** y **Mozilla Firefox 162.0** (ver [TESTING.md](TESTING.md) y [TESTING.pdf](TESTING.pdf)).
