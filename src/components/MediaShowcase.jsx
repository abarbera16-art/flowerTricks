import { SHOWCASE_MEDIA } from '../data/mockData';

export default function MediaShowcase() {
  const { video, audio, logoSvg } = SHOWCASE_MEDIA;

  return (
    <section
      className="ft-media-showcase container-fluid px-4 px-md-5 py-4"
      aria-labelledby="media-showcase-heading"
    >
      <div className="ft-media-showcase__header d-flex align-items-center gap-2 mb-2">
        <img
          src={logoSvg}
          alt="Isotipo floral vectorial de Flower Tricks"
          width="32"
          height="33"
          className="ft-media-showcase__logo"
          loading="lazy"
          decoding="async"
        />
        <h2 id="media-showcase-heading" className="ft-media-showcase__heading mb-0">
          Experiencia en Nuestro Obrador Botánico
        </h2>
      </div>
      <p className="ft-media-showcase__intro mb-4">
        Descubre cómo seleccionamos a mano cada tallo fresco y sumérgete en la atmósfera
        acústica de nuestro taller floral artesanal.
      </p>

      <div className="row g-4 align-items-stretch">
        {/* Columna 1: Vídeo corporativo (.webm primero + respaldo .mp4) */}
        <div className="col-12 col-lg-7">
          <article
            className="ft-media-showcase__card h-100"
            aria-labelledby="media-video-title"
          >
            <h3 id="media-video-title" className="ft-media-showcase__card-title">
              Arte floral en movimiento
            </h3>

            <figure className="media-video ft-media-showcase__figure mb-2">
              <video
                id="video-principal"
                className="ft-media-showcase__video"
                controls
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
                  default
                />
                <p>
                  Tu navegador no puede reproducir este vídeo.{' '}
                  <a href={video.mp4}>Descárgalo aquí</a>.
                </p>
              </video>
              <figcaption className="ft-media-showcase__caption">
                {video.caption}
              </figcaption>
            </figure>

            <p
              id="video-status"
              className="ft-media-showcase__status mb-0"
              role="status"
              aria-live="polite"
            >
              Vídeo listo para reproducir.
            </p>
          </article>
        </div>

        {/* Columna 2: Audio ambiental (.ogg primero + respaldo .mp3) y Canvas */}
        <div className="col-12 col-lg-5">
          <article
            className="ft-media-showcase__card h-100 d-flex flex-column justify-content-between"
            aria-labelledby="media-audio-title"
          >
            <div>
              <h3 id="media-audio-title" className="ft-media-showcase__card-title">
                Paisaje sonoro del taller
              </h3>
              <p className="ft-media-showcase__helper">
                Pulsa reproducir para escuchar la campanilla acústica artesanal de
                bienvenida a nuestras floristerías.
              </p>

              <div className="ft-media-showcase__canvas-box mb-3">
                <canvas
                  id="audio-canvas"
                  className="ft-media-showcase__canvas"
                  width="420"
                  height="88"
                  aria-hidden="true"
                />
              </div>

              <figure className="media-audio ft-media-showcase__figure mb-2">
                <audio
                  id="audio-principal"
                  className="ft-media-showcase__audio"
                  controls
                  preload="metadata"
                >
                  <source src={audio.ogg} type="audio/ogg" />
                  <source src={audio.mp3} type="audio/mpeg" />
                  <track
                    kind="captions"
                    src={audio.captionsVtt}
                    srcLang="es"
                    label="Español"
                    default
                  />
                  <p>
                    Tu navegador no soporta audio. <a href={audio.mp3}>Descárgalo aquí</a>
                    .
                  </p>
                </audio>
                <figcaption className="ft-media-showcase__caption">
                  {audio.caption}
                </figcaption>
              </figure>
            </div>

            <p
              id="audio-status"
              className="ft-media-showcase__status mb-0"
              role="status"
              aria-live="polite"
            >
              Audio listo para reproducir.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
