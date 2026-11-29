import Image from "next/image";

/**
 * The one way to show a product's cover (product.images[0]).
 * Covers are pre-normalized by scripts/build-covers.py (same canvas, same box, same centre),
 * so they are only ever laid in with object-contain: no per-place scale or object-position.
 */
export default function ProductCover({
  src,
  alt = "",
  sizes,
  priority = false,
  className = "",
}: {
  src: string;
  alt?: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={`object-contain object-center mix-blend-multiply ${className}`}
    />
  );
}
