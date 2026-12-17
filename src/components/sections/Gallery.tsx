"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import clsx from "clsx";
import { galleryColumns, photos, type Photo as PhotoType } from "@/content/photos";
import { gallery } from "@/content/copy";
import { Photo } from "@/components/ui/Photo";
import { Section, SectionHeader, SectionHeading } from "@/components/ui/Section";
import { SwipeRow } from "@/components/ui/SwipeRow";
import { buttonClasses } from "@/components/ui/Button";

// The lightbox is only needed after a click, so it loads then instead of with the page.
const Lightbox = dynamic(() => import("./GalleryLightbox"), { ssr: false });

/** Heights per column, as drawn in Figma 16:306. */
const heights = [
  ["h-[300px]", "h-[220px]", "h-[240px]", "h-[220px]"],
  ["h-[340px]", "h-[260px]", "h-[220px]", "h-[200px]"],
  ["h-[260px]", "h-[280px]", "h-[220px]", "h-[240px]"],
];

/**
 * 06 Gallery · masonry (Figma 16:300; phone 17:207 swipe row).
 * Click any photo: full-screen lightbox, arrow keys and swipe to move, Esc to close.
 */
export function Gallery() {
  const ready = Object.values(photos).filter((p) => p.ready);
  const [index, setIndex] = useState(-1);
  const open = (photo: PhotoType) => {
    const i = ready.findIndex((p) => p.id === photo.id);
    if (i >= 0) setIndex(i);
  };

  const tile = (photo: PhotoType, className: string) => (
    <button
      key={photo.id}
      type="button"
      onClick={() => open(photo)}
      disabled={!photo.ready}
      aria-label={`Open photo: ${photo.alt}`}
      className={clsx("group relative block w-full overflow-hidden rounded-card disabled:cursor-default", className)}
    >
      <span className="absolute inset-0 rounded-[inherit] transition-transform duration-300 ease-out group-enabled:group-hover:scale-[1.04]">
        <Photo photo={photo} sizes="(min-width: 768px) 33vw, 85vw" />
      </span>
    </button>
  );

  return (
    <Section id="gallery">
      <SectionHeader className="max-md:flex-row max-md:items-end max-md:justify-between">
        <SectionHeading>{gallery.heading}</SectionHeading>
        <button
          type="button"
          onClick={() => setIndex(0)}
          disabled={ready.length === 0}
          title={ready.length === 0 ? "Photos are coming soon" : undefined}
          className={buttonClasses("leaf", "md", "shrink-0 disabled:opacity-50 max-md:px-5")}
        >
          See all photos
        </button>
      </SectionHeader>

      <div className="mt-6 md:hidden">
        <SwipeRow label="Gallery" itemClassName="w-[calc(100%-58px)]">
          {galleryColumns.flat().map((p) => tile(p, "h-[300px]"))}
        </SwipeRow>
      </div>

      <div className="mt-8 hidden gap-4 md:grid md:grid-cols-3 lg:mt-10 lg:gap-5">
        {galleryColumns.map((col, c) => (
          <div key={c} className="flex flex-col gap-4 lg:gap-5">
            {col.map((photo, r) => tile(photo, heights[c][r]))}
          </div>
        ))}
      </div>

      {index >= 0 && (
        <Lightbox
          index={index}
          close={() => setIndex(-1)}
          slides={ready.map((p) => ({ src: p.src, alt: p.alt }))}
        />
      )}
    </Section>
  );
}
