import { asset } from "@/config/site";

/** Responsive WebP photograph with fixed aspect ratio and lazy loading below the fold. */
export function Photo({
  base,
  widths,
  alt,
  ratio = "16/9",
  ratioClass,
  sizes = "(min-width: 1024px) 33vw, 100vw",
  priority = false,
  className = "",
}: {
  base: string;
  widths: [number, number];
  alt: string;
  ratio?: string;
  /** Tailwind aspect classes (e.g. responsive); overrides ratio when given. */
  ratioClass?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  const [large, small] = widths;
  return (
    <img
      src={asset(`${base}-${large}.webp`)}
      srcSet={`${asset(`${base}-${small}.webp`)} ${small}w, ${asset(`${base}-${large}.webp`)} ${large}w`}
      sizes={sizes}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      style={ratioClass ? undefined : { aspectRatio: ratio }}
      className={`block w-full rounded-[8px] bg-mist object-cover ${ratioClass ?? ""} ${className}`}
    />
  );
}
