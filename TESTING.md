# Reporte de Pruebas Multimedia — Flower Tricks (Práctica 4)

## 1. Entorno de Pruebas

- **Sistema operativo:** Windows 11 (64 bits).
- **Navegadores probados:** Google Chrome / Microsoft Edge (Chromium) y Mozilla Firefox.
- **Servidor local:** Servidor de desarrollo de Vite (`npm run dev` en `localhost:5173`) y comprobación de la carpeta compilada (`dist/`) con la extensión **Live Server** de VS Code.
- **Revisión de código:** Comprobado sin errores en la consola del navegador, pestaña Network sin fallos 404 y validadores de la W3C (HTML y CSS).

---

## 2. Pruebas en Dispositivos Simulados (DevTools)

| Dispositivo | Resolución | Maquetación | Imágenes (`<picture>`) | Vídeo (`.webm` / `.mp4`) | Audio (`.ogg` / `.mp3`) y Canvas |
| :--- | :---: | :--- | :--- | :--- | :--- |
| **iPhone 14 Pro** | `393 × 852 px` | **Correcto** — Todo en 1 columna, título centrado, sin scroll lateral y columna *Media* en el acordeón del pie. | **Correcto** — Cargan en `.webp` rápido y sin descuadrar las tarjetas. | **Correcto** — Autoplay fluido en el Hero con botón propio de pausa y controles nativos en *Media*. | **Correcto** — Reproduce en la vista *Media*, cambia el estado y mueve el canvas. |
| **Pixel 7** | `412 × 915 px` | **Correcto** — Se ve bien tanto en modo claro como en modo oscuro. | **Correcto** — La foto principal carga al momento y el resto con `lazy`. | **Correcto** — Mantiene el formato `16:9` y muestra bien el póster inicial. | **Correcto** — Las barras del canvas se ven bien sobre el fondo oscuro y respeta el silencio global. |
| **iPad Air** | `820 × 1180 px` | **Correcto** — Catálogo en 2 columnas y cabecera centrada sin solapes. | **Correcto** — Elige el tamaño adecuado según el ancho con `srcset` y `sizes`. | **Correcto** — Se adapta al contenedor sin deformarse. | **Correcto** — Funcionan los eventos `play`, `pause` y `ended`. |
| **Escritorio** | `1440 × 900 px` | **Correcto** — Portada en 4 columnas con título centrado y columna *Media* a la derecha de *Síguenos* en el footer. | **Correcto** — En tarjetas pequeñas descarga la versión `-600.webp` más ligera. | **Correcto** — Se reproduce fluido a `720p` en el Hero y con `controls` en *Media*. | **Correcto** — Suena la campanita, se anima el canvas y el botón del Hero silencia toda la web. |

---

## 3. Pruebas en Navegadores (`currentSrc`)

Para comprobar qué archivo carga realmente cada navegador según el orden de los `<source>`, revisé la pestaña **Network** (`Img` y `Media`) tanto en **Inicio** como al entrar en **Media** desde el footer, y ejecuté este comando en la consola:

```js
document.querySelectorAll('picture img, video, audio').forEach((el) => {
  console.log(el.tagName, el.currentSrc);
});
```

| Elemento | Formatos puestos en HTML | Archivo cargado en Chrome / Edge | Archivo cargado en Firefox | Resultado |
| :--- | :--- | :--- | :--- | :--- |
| **Imagen Hero (`<picture>`)** | `.webp` y respaldo `.jpg` | `src/media/img/peonies-autor.webp` | `src/media/img/peonies-autor.webp` | Carga bien (`200 OK`), sin errores |
| **Tarjetas (`<picture>`)** | `.webp` (`600w` / normal) y `.jpg` | `src/media/img/lirios-blancos-600.webp` | `src/media/img/lirios-blancos-600.webp` | Carga bien (`200 OK`), sin errores |
| **Icono flor** | `.svg` | `src/media/img/logo-flor.svg` | `src/media/img/logo-flor.svg` | Carga bien (`200 OK`), no se pixela |
| **Vídeo principal (Hero / Media)** | 1.º `.webm` / 2.º `.mp4` | `src/media/video/rosas-eucalipto-hero.webm` | `src/media/video/rosas-eucalipto-hero.webm` | Reproduce `.webm` sin fallos |
| **Audio principal (Media)** | 1.º `.ogg` / 2.º `.mp3` | `src/media/audio/campanita.ogg` | `src/media/audio/campanita.ogg` | Reproduce `.ogg` sin fallos |

---

## 4. Capturas de las Pruebas

| Vista Inicio en iPhone 14 Pro (modo claro) | Vista Media en Pixel 7 (modo oscuro y audio) |
| :---: | :---: |
| ![Inicio en iPhone 14 Pro](docs/capturas/device-iphone14pro-home.png) | ![Vista Media en Pixel 7 modo oscuro](docs/capturas/device-pixel7-multimedia-dark.png) |
| *Captura 1. Portada en iPhone 14 Pro con cabecera centrada, vídeo Hero con botones de pausa y mute global, puntos inferiores y `<picture>`.* | *Captura 2. Vista Media en Pixel 7 (abierta desde el footer) con `<video controls>`, `<audio controls>` `.ogg` y canvas activo.* |

| Prueba en navegador Chromium (Inicio) | Prueba en navegador Firefox (sección Media) |
| :---: | :---: |
| ![Hero en Chromium](docs/capturas/browser-chromium-multimedia.png) | ![Sección Media en Firefox](docs/capturas/browser-firefox-multimedia.png) |
| *Captura 3. Inicio en Chromium con el vídeo `.webm` en autoplay, botones circulares superiores, puntos inferiores y tarjetas `.webp`.* | *Captura 4. Sección Media en Firefox cargando vídeo `.webm` y audio `.ogg` con controles nativos, estado accesible y canvas.* |

---

## 5. Problemas Encontrados y Solución

1. **Nombres de archivos originales:** En `media-bruto` había archivos con mayúsculas y espacios (por ejemplo `Rosas-Eucalipto-Hero.mp4` o `gota  de agua.mp3`). Al copiarlos a `src/media/` los renombré todos a minúsculas y con guiones para evitar fallos de rutas en GitHub.
2. **Centrado del header y controles del carrusel:** Como en el header había más iconos a la derecha que a la izquierda, centré el título `FLOWER TRICKS` usando CSS Grid (`1fr auto 1fr`) y pasé el enlace *Media* a una nueva columna en el footer. En el Hero dejé el vídeo en `autoplay` silencioso controlado desde el botón superior derecho, junto a un botón global para silenciar todos los sonidos de la web.
3. **Error 404 del favicon y campo de correo en móvil:** Al abrir `F12` salía un 404 por `favicon.ico` (solucionado enlazando `src/media/img/logo-flor.svg`), y en pantallas pequeñas ajusté el `flex` del campo de correo de la newsletter en `_footer.scss`.

---

## 6. Conclusión

Tras probar la web en móvil, tablet y escritorio, tanto en Chromium como en Firefox se cargan primero los formatos ligeros (`.webp`, `.webm` y `.ogg`), dejando `.jpg`, `.mp4` y `.mp3` preparados como respaldo. La portada conserva su diseño limpio con el vídeo integrado en el carrusel y silencio global para todas las páginas, mientras que el apartado **Media** del footer reúne los reproductores con `controls`, mensajes de estado y animación en `<canvas>` sin errores en consola ni enlaces rotos.
