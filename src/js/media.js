/**
 * FLOWER TRICKS — Controlador externo de interactividad multimedia (Vanilla JS)
 * Escucha eventos play, pause y ended en <audio> y <video>, actualiza mensajes
 * accesibles con aria-live="polite" y anima ondas botánicas en <canvas>.
 */
(function initFlowerTricksMedia() {
  let animationFrameId = null;
  let phase = 0;

  // Comprueba si el usuario prefiere reducir animaciones en el sistema
  function prefersReducedMotion() {
    return (
      typeof window !== 'undefined' &&
      Boolean(window.matchMedia) &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }

  // Lee colores activos del tema claro/oscuro desde variables CSS
  function getThemePalette() {
    const styles = getComputedStyle(document.documentElement);
    return {
      brand: styles.getPropertyValue('--ft-brand-color').trim() || '#d48c84',
      accent: styles.getPropertyValue('--ft-accent-color').trim() || '#76b5c5',
      muted:
        styles.getPropertyValue('--ft-border-subtle').trim() || 'rgba(26,26,26,0.25)',
    };
  }

  // Dibuja un fotograma de barras/ondas suaves en el canvas decorativo
  function drawVisualizerFrame(canvas, isPlaying) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { width, height } = canvas;
    const { brand, accent, muted } = getThemePalette();
    ctx.clearRect(0, 0, width, height);

    const barCount = 28;
    const gap = 5;
    const barWidth = (width - gap * (barCount - 1)) / barCount;
    const centerY = height / 2;

    for (let i = 0; i < barCount; i += 1) {
      let amplitude = 6;
      if (isPlaying) {
        const waveA = Math.sin(phase + i * 0.38);
        const waveB = Math.cos(phase * 1.35 - i * 0.22);
        amplitude = 8 + Math.abs(waveA * 0.6 + waveB * 0.4) * (height * 0.38);
      }

      const x = i * (barWidth + gap);
      const y = centerY - amplitude / 2;
      ctx.fillStyle = !isPlaying ? muted : i % 2 === 0 ? brand : accent;
      ctx.beginPath();
      if (typeof ctx.roundRect === 'function') {
        ctx.roundRect(x, y, barWidth, amplitude, 3);
      } else {
        ctx.rect(x, y, barWidth, amplitude);
      }
      ctx.fill();
    }
  }

  // Detiene el bucle requestAnimationFrame activo para evitar consumo en pausa
  function stopCanvasAnimation(canvas) {
    if (animationFrameId !== null) {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = null;
    }
    drawVisualizerFrame(canvas, false);
  }

  // Inicia la animación continua mientras el audio se está reproduciendo
  function startCanvasAnimation(audio, canvas) {
    if (!canvas) return;
    if (prefersReducedMotion()) {
      phase = 1.2;
      drawVisualizerFrame(canvas, true);
      return;
    }

    if (animationFrameId !== null) {
      cancelAnimationFrame(animationFrameId);
    }

    function renderLoop() {
      if (audio.paused || audio.ended) {
        stopCanvasAnimation(canvas);
        return;
      }
      phase += 0.085;
      drawVisualizerFrame(canvas, true);
      animationFrameId = requestAnimationFrame(renderLoop);
    }

    animationFrameId = requestAnimationFrame(renderLoop);
  }

  // Actualiza texto y estado visual del aviso aria-live="polite"
  function updateStatusMessage(element, message, isPlaying) {
    if (!element) return;
    element.textContent = message;
    element.classList.toggle('ft-media-showcase__status--playing', Boolean(isPlaying));
  }

  // Vincula los eventos play, pause y ended a los reproductores si aún no están enlazados
  function bindMediaElements() {
    const audio = document.getElementById('audio-principal');
    const audioStatus = document.getElementById('audio-status');
    const canvas = document.getElementById('audio-canvas');

    if (audio && audio.dataset.mediaBound !== 'true') {
      audio.dataset.mediaBound = 'true';
      drawVisualizerFrame(canvas, false);

      audio.addEventListener('play', () => {
        updateStatusMessage(
          audioStatus,
          'Reproduciendo paisaje sonoro del taller (campanilla artesanal)...',
          true
        );
        startCanvasAnimation(audio, canvas);
      });

      audio.addEventListener('pause', () => {
        if (!audio.ended) {
          updateStatusMessage(audioStatus, 'Audio en pausa.', false);
          stopCanvasAnimation(canvas);
        }
      });

      audio.addEventListener('ended', () => {
        updateStatusMessage(audioStatus, 'Reproducción de audio finalizada.', false);
        stopCanvasAnimation(canvas);
      });
    }

    const video = document.getElementById('video-principal');
    const videoStatus = document.getElementById('video-status');

    if (video && video.dataset.mediaBound !== 'true') {
      video.dataset.mediaBound = 'true';

      video.addEventListener('play', () => {
        updateStatusMessage(
          videoStatus,
          'Reproduciendo vídeo del obrador botánico...',
          true
        );
      });

      video.addEventListener('pause', () => {
        if (!video.ended) {
          updateStatusMessage(videoStatus, 'Vídeo en pausa.', false);
        }
      });

      video.addEventListener('ended', () => {
        updateStatusMessage(videoStatus, 'Reproducción de vídeo finalizada.', false);
      });
    }
  }

  // Inicialización y observación del contenedor raíz para cambios de vista SPA
  bindMediaElements();

  const rootNode = document.getElementById('root') || document.body;
  if (rootNode && typeof MutationObserver !== 'undefined') {
    const observer = new MutationObserver(() => {
      bindMediaElements();
    });
    observer.observe(rootNode, { childList: true, subtree: true });

    // Redibuja el canvas en reposo al alternar entre modo claro y modo oscuro
    const themeObserver = new MutationObserver(() => {
      const audio = document.getElementById('audio-principal');
      const canvas = document.getElementById('audio-canvas');
      if (canvas && (!audio || audio.paused || audio.ended)) {
        drawVisualizerFrame(canvas, false);
      }
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });
  }
})();
