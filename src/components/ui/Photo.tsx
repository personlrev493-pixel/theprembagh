import Image from "next/image";
import clsx from "clsx";
import type { Photo as PhotoType } from "@/content/photos";

type Props = {
  photo: PhotoType;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Hide the slot label (for tiny thumbnails). */
  bare?: boolean;
  /** The photo repeats information the page already gives in text: hide it from screen readers. */
  decorative?: boolean;
};

/**
 * Fills its parent (give the parent a size, `relative` and `overflow-hidden`).
 * Shows the Figma-style dashed placeholder until the photo is marked ready.
 */
export function Photo({ photo, className, sizes = "100vw", priority, bare, decorative }: Props) {
  if (!photo.ready) {
    return (
      <div
        role={decorative ? undefined : "img"}
        aria-label={decorative ? undefined : photo.alt}
        aria-hidden={decorative || undefined}
        className={clsx(
          "absolute inset-0 flex flex-col items-center justify-center gap-1.5 rounded-[inherit] border border-dashed border-placeholder-ink/35 bg-placeholder p-4 text-center",
          className,
        )}
      >
        {!bare && (
          <>
            <span className="text-[13px] font-bold tracking-[0.08em] text-placeholder-ink">PHOTO {photo.id}</span>
            <span className="max-w-[300px] text-[11px] leading-snug text-placeholder-ink/80">{photo.brief}</span>
          </>
        )}
      </div>
    );
  }

  return (
    <Image
      src={photo.src}
      alt={decorative ? "" : photo.alt}
      fill
      sizes={sizes}
      priority={priority}
      className={clsx("object-cover", className)}
    />
  );
}
