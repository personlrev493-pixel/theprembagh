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
};

/**
 * Fills its parent (give the parent a size, `relative` and `overflow-hidden`).
 * Shows the Figma-style dashed placeholder until the photo is marked ready.
 */
export function Photo({ photo, className, sizes = "100vw", priority, bare }: Props) {
  if (!photo.ready) {
    return (
      <div
        role="img"
        aria-label={photo.alt}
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
      alt={photo.alt}
      fill
      sizes={sizes}
      priority={priority}
      className={clsx("object-cover", className)}
    />
  );
}
