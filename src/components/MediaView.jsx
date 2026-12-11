import { SHOWCASE_MEDIA } from '../data/mockData';

export default function MediaView({ onBack, isSoundMuted = false }) {
  const { video, audio, logoSvg } = SHOWCASE_MEDIA;

  return (
    <main
      className="ft-main ft-media-view flex-grow-1 container py-3 px-3 px-md-5"
      aria-labelledby="media-view-heading"
    >
      <button
        type="button"
        className="ft-product-detail__back-btn mb-2"
        onClick={onBack}
        aria-label="Volver al catálogo principal"
      >
        <span aria-hidden="true">←</span> Volver al catálogo
      </button>

      <header className="ft-media-view__header d-flex align-items-center gap-2 mb-1">
        <img
          src={logoSvg}
          alt=""
          width="28"
          height="29"
          className="ft-media-view__logo"
          loading="lazy"
          decoding="async"
        />
        <h1 id="media-view-heading" className="ft-media-view__title mb-0" tabIndex={-1}>
          Media — FLOWER TRICKS
        </h1>
      </header>
      <p className="ft-media-view__intro mb-3">
        Vídeo promocional de nuestras flores y paisaje sonoro artesanal del taller con
        controles accesibles y visualizador en directo.
      </p>

      <div className="row g-3 align-items-stretch">
        {/* Columna 1: Vídeo (.webm primero + respaldo .mp4) */}
        <div className="col-12 col-lg-7">
          <section
            className="ft-media-view__card h-100"
            aria-labelledby="media-video-title"
          >
            <h2 id="media-video-title" className="ft-media-view__card-title">
              Vídeo del taller floral
            </h2>

            <figure className="media-video ft-media-view__figure mb-2">
              <video
                id="video-media"
                className="ft-media-view__video"
                controls
                muted={isSoundMuted}
                preload="metadata"
                playsInline
                poster={video.poster}
                width={video.width}
                height={video.height}
              >
                <source src={video.webm} type="video/webm" />
                <source src={video.mp4} type="video/mp4" />
                <track
                  kind="captions"
                  src={video.captionsVtt}
                  srcLang="es"
                  label="Español"
                />
                <p>
                  Tu navegador no puede reproducir este vídeo.{' '}
                  <a href={video.mp4}>Descárgalo aquí</a>.
                </p>
              </video>
              <figcaption className="ft-media-view__caption">{video.caption}</figcaption>
            </figure>

            <p
              id="video-status"
              className="ft-media-view__status mb-0"
              role="status"
              aria-live="polite"
            >
              Vídeo listo para reproducir.
            </p>
          </section>
        </div>

        {/* Columna 2: Audio (.ogg primero + respaldo .mp3) y visualizador Canvas */}
        <div className="col-12 col-lg-5">
          <section
            className="ft-media-view__card h-100 d-flex flex-column justify-content-between"
            aria-labelledby="media-audio-title"
          >
            <div>
              <h2 id="media-audio-title" className="ft-media-view__card-title">
                Audio ambiental
              </h2>
              <p className="ft-media-view__helper">
                Pulsa reproducir para escuchar la campanilla artesanal de bienvenida de
                nuestra tienda.
              </p>

              <div className="ft-media-view__canvas-box mb-3">
                <canvas
                  id="audio-canvas"
                  className="ft-media-view__canvas"
                  width="420"
                  height="88"
                  aria-hidden="true"
                />
              </div>

              <figure className="media-audio ft-media-view__figure mb-2">
                <audio
                  id="audio-principal"
                  className="ft-media-view__audio"
                  controls
                  muted={isSoundMuted}
                  preload="metadata"
                >
                  <source src={audio.ogg} type="audio/ogg" />
                  <source src={audio.mp3} type="audio/mpeg" />
                  <track
                    kind="captions"
                    src={audio.captionsVtt}
                    srcLang="es"
                    label="Español"
                  />
                  <p>
                    Tu navegador no soporta audio. <a href={audio.mp3}>Descárgalo aquí</a>
                    .
                  </p>
                </audio>
                <figcaption className="ft-media-view__caption">
                  {audio.caption}
                </figcaption>
              </figure>
            </div>

            <p
              id="audio-status"
              className="ft-media-view__status mb-0"
              role="status"
              aria-live="polite"
            >
              Audio listo para reproducir.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
