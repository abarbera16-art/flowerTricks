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
| **iPhone 14 Pro** | `393 × 852 px` | **Correcto** — Todo en 1 columna, sin scroll lateral y menú inferior bien fijo. | **Correcto** — Cargan en `.webp` rápido y sin descuadrar las tarjetas. | **Correcto** — Se ajusta al ancho sin salirse y los controles se pulsan bien. | **Correcto** — Reproduce sin cortes, cambia el texto de estado y mueve el canvas. |
| **Pixel 7** | `412 × 915 px` | **Correcto** — Se ve bien tanto en modo claro como en modo oscuro. | **Correcto** — La foto principal carga al momento y el resto con `lazy`. | **Correcto** — Mantiene el formato `16:9` y muestra bien el póster inicial. | **Correcto** — Las barras del canvas se ven bien sobre el fondo oscuro. |
| **iPad Air** | `820 × 1180 px` | **Correcto** — Catálogo en 2 columnas y cabecera completa visible. | **Correcto** — Elige el tamaño adecuado según el ancho con `srcset` y `sizes`. | **Correcto** — Se adapta al contenedor sin deformarse. | **Correcto** — Funcionan los eventos `play`, `pause` y `ended`. |
| **Escritorio** | `1440 × 900 px` | **Correcto** — 4 columnas en Top Ventas y 2 columnas en la zona multimedia. | **Correcto** — En tarjetas pequeñas descarga la versión `-600.webp` más ligera. | **Correcto** — Se reproduce fluido a `720p` con sus controles y subtítulos. | **Correcto** — Suena el audio de la campanita y se anima el canvas a la vez. |

---

## 3. Pruebas en Navegadores (`currentSrc`)

Para comprobar qué archivo elige realmente cada navegador según el orden de los `<source>`, revisé la pestaña **Network** (`Img` y `Media`) y ejecuté este comando en la consola:

```js
document.querySelectorAll('picture img, video, audio').forEach((el) => {
  console.log(el.tagName, el.currentSrc);
});
```

| Elemento | Formatos puestos en HTML | Archivo cargado en Chrome / Edge | Archivo cargado en Firefox | Resultado |
| :--- | :--- | :--- | :--- | :--- |
| **Imagen Hero (`<picture>`)** | `.webp` y respaldo `.jpg` | `src/media/img/rosas-carmesi-lluvia.webp` | `src/media/img/rosas-carmesi-lluvia.webp` | Carga bien (`200 OK`), sin errores |
| **Tarjetas (`<picture>`)** | `.webp` (`600w` / normal) y `.jpg` | `src/media/img/lirios-blancos-600.webp` | `src/media/img/lirios-blancos-600.webp` | Carga bien (`200 OK`), sin errores |
| **Icono flor** | `.svg` | `src/media/img/logo-flor.svg` | `src/media/img/logo-flor.svg` | Carga bien (`200 OK`), no se pixela |
| **Vídeo principal** | 1.º `.webm` / 2.º `.mp4` | `src/media/video/rosas-eucalipto-hero.webm` | `src/media/video/rosas-eucalipto-hero.webm` | Reproduce `.webm` sin fallos |
| **Audio principal** | 1.º `.ogg` / 2.º `.mp3` | `src/media/audio/campanita.ogg` | `src/media/audio/campanita.ogg` | Reproduce `.ogg` sin fallos |

---

## 4. Capturas de las Pruebas

| Vista móvil en iPhone 14 Pro (modo claro) | Vista móvil en Pixel 7 (modo oscuro y audio) |
| :---: | :---: |
| ![Vista móvil en iPhone 14 Pro](docs/capturas/device-iphone14pro-home.png) | ![Sección multimedia en Pixel 7 modo oscuro](docs/capturas/device-pixel7-multimedia-dark.png) |
| *Captura 1. Portada y tarjetas con `<picture>` en iPhone 14 Pro sin scroll horizontal.* | *Captura 2. Sección de vídeo y audio reproduciendo con el canvas activo en Pixel 7.* |

| Prueba en navegador Chromium (escritorio) | Prueba en navegador Firefox (escritorio) |
| :---: | :---: |
| ![Reproductores en Chromium](docs/capturas/browser-chromium-multimedia.png) | ![Reproductores en Firefox](docs/capturas/browser-firefox-multimedia.png) |
| *Captura 3. Vídeo `.webm` y audio `.ogg` funcionando en Chromium con el mensaje de estado.* | *Captura 4. Misma sección probada en Firefox con sus controles propios y animación activa.* |

---

## 5. Problemas Encontrados y Solución

1. **Nombres de archivos originales:** En `media-bruto` había archivos con mayúsculas y espacios (por ejemplo `Rosas-Eucalipto-Hero.mp4` o `gota  de agua.mp3`). Al copiarlos a `src/media/` los renombré todos a minúsculas y con guiones para evitar errores de rutas en GitHub.
2. **Error 404 del favicon en la consola:** Al abrir `F12` aparecía un fallo 404 porque el navegador buscaba un `favicon.ico` que no existía. Lo solucioné enlazando `src/media/img/logo-flor.svg` en la cabecera del `index.html`.
3. **Visibilidad del canvas en modo oscuro:** Si cambiaba al modo oscuro con el audio parado, las barras en reposo casi no se veían sobre el fondo negro. Ajusté `src/js/media.js` para que vuelva a dibujar el canvas al cambiar el tema.

---

## 6. Conclusión

Tras probar la web en móvil, tablet y escritorio, tanto en Chromium como en Firefox se cargan primero los formatos ligeros (`.webp`, `.webm` y `.ogg`), dejando `.jpg`, `.mp4` y `.mp3` preparados como respaldo por si hicieran falta. Los reproductores responden bien a los controles y al script de eventos sin dejar errores en consola ni enlaces rotos.
