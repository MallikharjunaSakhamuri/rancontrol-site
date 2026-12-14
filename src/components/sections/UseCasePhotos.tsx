import { asset } from "@/config/site";
import { useCases } from "@/content/useCases";

/**
 * Renders licensed industry photographs configured in src/content/useCases.ts.
 * Renders nothing until at least two photographs have been supplied, so visitors never see placeholders.
 */
export function UseCasePhotoStrip() {
  const photos = useCases.filter((u) => u.image).slice(0, 4);
  if (photos.length < 2) return null;
  return (
    <div className={`mt-14 grid gap-4 ${photos.length === 2 ? "sm:grid-cols-2" : photos.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-4"}`}>
      {photos.map((u) => (
        <figure key={u.slug}>
          <img
            src={asset(u.image!.src)}
            alt={u.image!.alt}
            loading="lazy"
            decoding="async"
            className="aspect-[4/3] w-full rounded-[6px] object-cover"
          />
          <figcaption className="mt-2 text-[0.8rem] text-muted">
            {u.title}. <span className="note">{u.image!.credit}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

/** Single photograph for a scenario on the Use Cases page; nothing when none is configured. */
export function UseCasePhoto({ slug }: { slug: string }) {
  const u = useCases.find((x) => x.slug === slug);
  if (!u?.image) return null;
  return (
    <figure className="mt-6">
      <img src={asset(u.image.src)} alt={u.image.alt} loading="lazy" decoding="async" className="aspect-[16/10] w-full rounded-[6px] object-cover" />
      <figcaption className="mt-2 note text-muted">{u.image.credit}</figcaption>
    </figure>
  );
}
