import { useState, useEffect, useRef } from 'react';
import { HERO_SLIDES } from '../data/mockData';
import ResponsivePicture from './ResponsivePicture';

export default function HeroCarousel({
  wishlistIds = [],
  onAddWishlist,
  onBuyNow,
  isSoundMuted = false,
  onToggleSoundMute,
}) {
  // Inicia en índice 1 ("Rosa centifolia") tal como estipula el diseño original
  const [activeIndex, setActiveIndex] = useState(1);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [isPaused, setIsPaused] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [isVideoPlaying, setIsVideoPlaying] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const isHoveredRef = useRef(false);
  const heroVideoRef = useRef(null);
  const activeIndexRef = useRef(activeIndex);
  activeIndexRef.current = activeIndex;

  // Detección de preferencia de movimiento reducido (WCAG 2.2.2)
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e) => {
      setPrefersReducedMotion(e.matches);
      if (e.matches) {
        setIsPaused(true);
      }
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Sincroniza reproducción/pausa del vídeo al montar o cambiar de diapositiva
  useEffect(() => {
    const videoEl = heroVideoRef.current;
    if (!videoEl) return;

    videoEl.defaultMuted = true;
    videoEl.muted = true;

    const isVideoSlide = Boolean(HERO_SLIDES[activeIndex]?.videoWebm);

    if (!isVideoSlide || prefersReducedMotion) {
      if (!videoEl.paused) {
        videoEl.pause();
      }
      setIsVideoPlaying(false);
      return;
    }

    if (!isPaused) {
      const playPromise = videoEl.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsVideoPlaying(true);
          })
          .catch(() => {
            setIsVideoPlaying(false);
            setIsPaused(true);
          });
      }
    } else {
      if (!videoEl.paused) {
        videoEl.pause();
      }
      setIsVideoPlaying(false);
    }
  }, [activeIndex, isPaused, prefersReducedMotion]);

  // Autoavance cada 4500 ms (se detiene mientras el vídeo se reproduce o está en pausa)
  useEffect(() => {
    if (prefersReducedMotion || isPaused || isVideoPlaying) return undefined;

    const intervalId = setInterval(() => {
      if (!isHoveredRef.current) {
        setActiveIndex((prev) => (prev === HERO_SLIDES.length - 1 ? 0 : prev + 1));
      }
    }, 4500);

    return () => clearInterval(intervalId);
  }, [activeIndex, isPaused, isVideoPlaying, prefersReducedMotion]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === HERO_SLIDES.length - 1 ? 0 : prev + 1));
  };

  const handleMouseEnter = () => {
    isHoveredRef.current = true;
  };

  const handleMouseLeave = () => {
    isHoveredRef.current = false;
  };

  const togglePause = () => {
    const videoEl = heroVideoRef.current;
    const isVideoSlide = Boolean(HERO_SLIDES[activeIndex]?.videoWebm);

    if (isVideoSlide && videoEl) {
      if (videoEl.paused) {
        setIsPaused(false);
        const playPromise = videoEl.play();
        if (playPromise !== undefined) {
          playPromise
            .then(() => {
              setIsVideoPlaying(true);
            })
            .catch(() => {
              setIsVideoPlaying(false);
              setIsPaused(true);
            });
        }
      } else {
        setIsPaused(true);
        videoEl.pause();
        setIsVideoPlaying(false);
      }
      return;
    }

    setIsPaused((prev) => !prev);
  };

  const isCurrentSlideVideo = Boolean(HERO_SLIDES[activeIndex]?.videoWebm);
  const isButtonPaused = isCurrentSlideVideo ? !isVideoPlaying : isPaused;
  const controlLabel = isCurrentSlideVideo
    ? isButtonPaused
      ? 'Reanudar vídeo del carrusel'
      : 'Pausar vídeo del carrusel'
    : isButtonPaused
      ? 'Reanudar rotación automática'
      : 'Pausar rotación automática';

  return (
    <section
      className="ft-hero w-100"
      aria-label="Carrusel de flores destacadas"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleMouseEnter}
      onBlur={handleMouseLeave}
    >
      {/* Pista deslizante horizontal */}
      <div
        className={`ft-hero__track ft-hero__track--slide-${activeIndex}${
          prefersReducedMotion ? ' ft-hero__track--no-motion' : ''
        }`}
        aria-live={isPaused ? 'polite' : 'off'}
      >
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          const isFav = wishlistIds.includes(slide.productId);

          return (
            <div
              key={slide.id}
              className="ft-hero__slide"
              role="group"
              aria-roledescription="diapositiva"
              aria-hidden={!isActive}
              aria-label={`Diapositiva ${index + 1} de ${HERO_SLIDES.length}`}
            >
              {slide.videoWebm ? (
                <video
                  ref={heroVideoRef}
                  id="video-principal"
                  autoPlay
                  muted
                  loop
                  playsInline
                  poster={slide.image}
                  width="1280"
                  height="720"
                  className="ft-hero__image ft-hero__video"
                  aria-label={slide.alt || slide.title}
                  onPlay={() => {
                    setIsVideoPlaying(true);
                    if (HERO_SLIDES[activeIndexRef.current]?.videoWebm) {
                      setIsPaused(false);
                    }
                  }}
                  onPause={() => {
                    setIsVideoPlaying(false);
                    if (
                      HERO_SLIDES[activeIndexRef.current]?.videoWebm &&
                      !heroVideoRef.current?.ended
                    ) {
                      setIsPaused(true);
                    }
                  }}
                  onEnded={() => setIsVideoPlaying(false)}
                >
                  <source src={slide.videoWebm} type="video/webm" />
                  <source src={slide.videoMp4} type="video/mp4" />
                  <track
                    kind="captions"
                    src={slide.videoCaptionsVtt}
                    srcLang="es"
                    label="Español"
                  />
                  <p>
                    Tu navegador no puede reproducir este vídeo.{' '}
                    <a href={slide.videoMp4}>Descárgalo aquí</a>.
                  </p>
                </video>
              ) : (
                <ResponsivePicture
                  srcSetWebp={slide.imageSrcSet}
                  fallbackSrc={slide.imageFallback}
                  sizes="100vw"
                  alt={slide.alt || slide.title}
                  width={slide.imageWidth}
                  height={slide.imageHeight}
                  pictureClassName="ft-hero__picture"
                  className="ft-hero__image"
                  priority={index === 0}
                />
              )}

              <div className="ft-hero__caption">
                <h2 className="ft-hero__title">{slide.title}</h2>
                <p className="ft-hero__subtitle">{slide.subtitle}</p>
                <div className="ft-hero__actions">
                  <button
                    type="button"
                    className="ft-btn-cta"
                    tabIndex={isActive ? 0 : -1}
                    aria-pressed={isFav}
                    aria-label={`Añadir a favoritos: ${slide.title}`}
                    onClick={() => onAddWishlist(slide.productId)}
                  >
                    Wishlist {isFav ? '✓' : ''}
                  </button>
                  <button
                    type="button"
                    className="ft-btn-cta"
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => onBuyNow(slide.productId)}
                  >
                    Comprar
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Flecha Lateral Izquierda */}
      <button
        type="button"
        className="ft-btn-arrow ft-btn-arrow--prev"
        onClick={handlePrev}
        aria-label="Ver fotografía anterior del carrusel"
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <line x1="19" y1="12" x2="5" y2="12" />
          <polyline points="12 19 5 12 12 5" />
        </svg>
      </button>

      {/* Flecha Lateral Derecha */}
      <button
        type="button"
        className="ft-btn-arrow ft-btn-arrow--next"
        onClick={handleNext}
        aria-label="Ver fotografía siguiente del carrusel"
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12 5 19 12 12 19" />
        </svg>
      </button>

      {/* 3 Círculos Indicadores Inferiores */}
      <div className="ft-hero__dots" role="group" aria-label="Indicadores de diapositiva">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              aria-pressed={isActive}
              aria-label={`Ir a la imagen ${index + 1}: ${slide.title}`}
              className={`ft-btn-dot ${isActive ? 'ft-btn-dot--active' : ''}`}
              onClick={() => setActiveIndex(index)}
            />
          );
        })}
      </div>

      {/* Botón Global para Silenciar / Activar todos los sonidos de la web */}
      <button
        type="button"
        className={`ft-hero__control-btn ft-hero__control-btn--mute${
          isSoundMuted ? ' ft-hero__control-btn--muted' : ''
        }`}
        onClick={onToggleSoundMute}
        aria-pressed={isSoundMuted}
        aria-label={
          isSoundMuted
            ? 'Activar todos los sonidos de la web'
            : 'Silenciar todos los sonidos de la web'
        }
        title={
          isSoundMuted
            ? 'Activar todos los sonidos de la web'
            : 'Silenciar todos los sonidos de la web'
        }
      >
        {isSoundMuted ? (
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" />
            <line x1="23" y1="9" x2="17" y2="15" />
            <line x1="17" y1="9" x2="23" y2="15" />
          </svg>
        ) : (
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" />
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
          </svg>
        )}
      </button>

      {/* Botón Accesible Pausar/Reanudar vídeo y rotación automática (WCAG 2.2.2) */}
      <button
        type="button"
        className="ft-hero__control-btn"
        onClick={togglePause}
        aria-pressed={isButtonPaused}
        aria-label={controlLabel}
        title={controlLabel}
      >
        {isButtonPaused ? (
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <polygon points="5 3 19 12 5 21 5 3" />
          </svg>
        ) : (
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <rect x="6" y="4" width="4" height="16" />
            <rect x="14" y="4" width="4" height="16" />
          </svg>
        )}
      </button>
    </section>
  );
}
