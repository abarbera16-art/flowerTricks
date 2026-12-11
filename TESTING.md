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
| **iPhone 14 Pro** | `393 × 852 px` | **Correcto** — Todo en 1 columna, sin scroll lateral y barra inferior con acceso a *Media*. | **Correcto** — Cargan en `.webp` rápido y sin descuadrar las tarjetas. | **Correcto** — Se integra en el Hero sin salirse y con controles táctiles limpios. | **Correcto** — Reproduce en la vista *Media*, cambia el estado y mueve el canvas. |
| **Pixel 7** | `412 × 915 px` | **Correcto** — Se ve bien tanto en modo claro como en modo oscuro. | **Correcto** — La foto principal carga al momento y el resto con `lazy`. | **Correcto** — Mantiene el formato `16:9` y muestra bien el póster inicial. | **Correcto** — Las barras del canvas se ven bien sobre el fondo oscuro. |
| **iPad Air** | `820 × 1180 px` | **Correcto** — Catálogo en 2 columnas y cabecera completa visible. | **Correcto** — Elige el tamaño adecuado según el ancho con `srcset` y `sizes`. | **Correcto** — Se adapta al contenedor sin deformarse. | **Correcto** — Funcionan los eventos `play`, `pause` y `ended`. |
| **Escritorio** | `1440 × 900 px` | **Correcto** — Portada original intacta (4 columnas) más acceso *Media* en cabecera y pie. | **Correcto** — En tarjetas pequeñas descarga la versión `-600.webp` más ligera. | **Correcto** — Se reproduce fluido a `720p` en el Hero y en *Media*. | **Correcto** — Suena el audio de la campanita y se anima el canvas a la vez. |

---

## 3. Pruebas en Navegadores (`currentSrc`)

Para comprobar qué archivo carga realmente cada navegador según el orden de los `<source>`, revisé la pestaña **Network** (`Img` y `Media`) tanto en **Inicio** como al entrar en **Media**, y ejecuté este comando en la consola:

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
| *Captura 1. Portada original en iPhone 14 Pro con vídeo en el Hero, `<picture>` y acceso a Media.* | *Captura 2. Reproductor de audio `.ogg` y canvas activo dentro de la vista Media en Pixel 7.* |

| Prueba en navegador Chromium (Inicio) | Prueba en navegador Firefox (sección Media) |
| :---: | :---: |
| ![Hero en Chromium](docs/capturas/browser-chromium-multimedia.png) | ![Sección Media en Firefox](docs/capturas/browser-firefox-multimedia.png) |
| *Captura 3. Inicio en Chromium con el vídeo `.webm` reproduciéndose en la 2.ª diapositiva del Hero.* | *Captura 4. Sección clickable Media en Firefox reproduciendo vídeo `.webm`, audio `.ogg` y canvas.* |

---

## 5. Problemas Encontrados y Solución

1. **Nombres de archivos originales:** En `media-bruto` había archivos con mayúsculas y espacios (por ejemplo `Rosas-Eucalipto-Hero.mp4` o `gota  de agua.mp3`). Al copiarlos a `src/media/` los renombré todos a minúsculas y con guiones para evitar errores de rutas en GitHub.
2. **Controles del vídeo en el carrusel Hero:** Al añadir `controls` al `<video>` del Hero, los puntos indicadores inferiores quedaban cerca de la barra del reproductor y tenían `pointer-events: none`. Quité esa regla CSS, subí los puntos a la parte superior y pausé el avance automático mientras el vídeo está reproduciéndose.
3. **Error 404 del favicon y campo de correo en móvil:** Al abrir `F12` salía un 404 por `favicon.ico` (solucionado enlazando `src/media/img/logo-flor.svg`), y en pantallas pequeñas el `<input>` de newsletter crecía de alto por el `flex-basis` en columna, ya corregido en `_footer.scss`.

---

## 6. Conclusión

Tras probar la web en móvil, tablet y escritorio, tanto en Chromium como en Firefox se cargan primero los formatos ligeros (`.webp`, `.webm` y `.ogg`), dejando `.jpg`, `.mp4` y `.mp3` preparados como respaldo por si hicieran falta. El diseño original de Inicio se mantiene intacto con el vídeo en el Hero, y la vista clickable **Media** integra el reproductor de audio, el estado accesible y el canvas sin errores en consola ni enlaces rotos.
