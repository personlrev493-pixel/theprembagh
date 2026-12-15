import Image from "next/image";
import clsx from "clsx";
import type { Photo as PhotoType } from "@/content/photos";

type Props = {
  photo: PhotoType;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

/**
 * Fills its parent (give the parent a size and `relative`).
 * Shows the Figma-style dashed placeholder until the photo is marked ready.
 */
export function Photo({ photo, className, sizes = "100vw", priority }: Props) {
  if (!photo.ready) {
    return (
      <div
        className={clsx(
          "absolute inset-0 flex flex-col items-center justify-center gap-1.5 border border-dashed border-olive/35 bg-sage-light p-4 text-center",
          className,
        )}
      >
        <span className="text-[13px] font-bold tracking-[0.08em] text-olive">PHOTO {photo.id}</span>
        <span className="max-w-[300px] text-[11px] leading-snug text-olive/80">{photo.brief}</span>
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
