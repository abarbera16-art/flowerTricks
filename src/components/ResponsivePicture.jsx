/**
 * FLOWER TRICKS — Componente reutilizable de imagen responsiva (<picture>)
 * Sirve WebP multirresolución con srcset + sizes y respaldo JPG con dimensiones reales.
 */

export default function ResponsivePicture({
  srcSetWebp,
  fallbackSrc,
  sizes,
  alt,
  width,
  height,
  className = '',
  pictureClassName = '',
  priority = false,
}) {
  const priorityProps = priority ? { fetchpriority: 'high' } : { loading: 'lazy' };

  return (
    <picture className={pictureClassName || undefined}>
      <source srcSet={srcSetWebp} sizes={sizes || undefined} type="image/webp" />
      <img
        src={fallbackSrc}
        alt={alt}
        width={width}
        height={height}
        className={className || undefined}
        decoding="async"
        {...priorityProps}
      />
    </picture>
  );
}
