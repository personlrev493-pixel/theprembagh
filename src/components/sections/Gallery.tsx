"use client";

import { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { galleryColumns, photos } from "@/content/photos";
import { Photo } from "@/components/ui/Photo";
import { Section, SectionHeading } from "@/components/ui/Section";

const heights = [
  ["h-[300px]", "h-[220px]", "h-[200px]"],
  ["h-[380px]", "h-[360px]"],
  ["h-[240px]", "h-[280px]", "h-[220px]"],
];

/**
 * 06 Gallery · masonry (Figma 16:300).
 * Click any photo: full-screen lightbox with arrow keys / swipe.
 * "See all photos" opens the lightbox on every ready photo.
 */
export function Gallery() {
  const all = Object.values(photos).filter((p) => p.ready);
  const [index, setIndex] = useState(-1);
  const open = (id: string) => setIndex(Math.max(0, all.findIndex((p) => p.id === id)));

  return (
    <Section id="gallery">
      <div className="flex items-end justify-between gap-6">
        <SectionHeading>Take a look around</SectionHeading>
        <button
          type="button"
          onClick={() => setIndex(0)}
          disabled={all.length === 0}
          className="rounded-full border border-ink/20 px-7 py-3.5 text-base font-medium hover:bg-white disabled:opacity-50"
        >
          See all photos
        </button>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {galleryColumns.map((col, c) => (
          <div key={c} className="flex flex-col gap-5">
            {col.map((photo, r) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => photo.ready && open(photo.id)}
                className={`relative overflow-hidden rounded-[20px] ${heights[c][r]}`}
              >
                <Photo photo={photo} sizes="(min-width: 768px) 33vw, 100vw" />
              </button>
            ))}
          </div>
        ))}
      </div>

      <Lightbox
        open={index >= 0}
        index={index}
        close={() => setIndex(-1)}
        slides={all.map((p) => ({ src: p.src, alt: p.alt }))}
      />
    </Section>
  );
}
