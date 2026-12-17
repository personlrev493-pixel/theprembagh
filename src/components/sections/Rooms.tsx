"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import useEmblaCarousel from "embla-carousel-react";
import { BedDouble, Snowflake, Tv } from "lucide-react";
import clsx from "clsx";
import { rooms } from "@/content/copy";
import type { Photo as PhotoType } from "@/content/photos";
import { Photo } from "@/components/ui/Photo";
import { Section, SectionHeader, SectionHeading } from "@/components/ui/Section";

const featureIcons = [BedDouble, Tv, Snowflake];

/**
 * 04 Rooms · tabs (Figma 16:153 desktop, 17:113 phone).
 * A tab crossfades the photo and details (250ms). The photo has its own swipe dots;
 * on phones, swiping sideways on the details changes bedroom.
 * Tablet: photo full width, details card underneath with the features in a row.
 */
export function Rooms() {
  const [active, setActive] = useState(0);
  const room = rooms.list[active];
  const count = rooms.list.length;

  return (
    <Section id="rooms">
      <SectionHeader>
        <SectionHeading>{rooms.heading}</SectionHeading>
        <div role="tablist" aria-label="Bedrooms" className="flex gap-1.5 rounded-full bg-white p-1.5 max-md:w-full">
          {rooms.list.map((r, i) => (
            <button
              key={r.name}
              id={`room-tab-${i}`}
              role="tab"
              aria-selected={i === active}
              aria-controls="room-panel"
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                  const next = (active + (e.key === "ArrowRight" ? 1 : -1) + count) % count;
                  setActive(next);
                  document.getElementById(`room-tab-${next}`)?.focus();
                }
              }}
              className={clsx(
                "min-h-11 rounded-full px-5 py-3 text-[15px] font-semibold whitespace-nowrap transition-colors duration-250 max-md:flex-1 max-md:px-2 max-md:text-[14px] lg:px-[26px] lg:py-[13px] lg:text-base",
                i === active ? "bg-leaf text-white" : "text-leaf hover:bg-wash",
              )}
            >
              {r.name}
            </button>
          ))}
        </div>
      </SectionHeader>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={room.name}
          id="room-panel"
          role="tabpanel"
          aria-labelledby={`room-tab-${active}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="mt-5 grid gap-4 md:mt-8 md:gap-5 lg:mt-10 lg:grid-cols-[minmax(0,760fr)_minmax(0,420fr)]"
        >
          <RoomPhotos photos={room.photos} />
          <motion.div
            onPanEnd={(_, info) => {
              if (Math.abs(info.offset.x) < 60) return;
              setActive((active + (info.offset.x < 0 ? 1 : -1) + count) % count);
            }}
            className="flex touch-pan-y flex-col justify-between md:rounded-tile md:bg-white md:p-8 lg:p-10"
          >
            <div>
              <h3 className="font-display text-[34px] leading-none font-light max-md:hidden lg:text-[46px]">{room.name}</h3>
              <p className="text-[15px] leading-[1.6] text-leaf/75 md:mt-3 md:text-[16px] lg:mt-3.5 lg:text-[17px]">{room.text}</p>
            </div>
            <ul className="mt-4 md:mt-6 md:grid md:grid-cols-3 md:gap-x-6 lg:block">
              {room.features.map((f, i) => {
                const Icon = featureIcons[i] ?? BedDouble;
                return (
                  <li key={f} className="flex items-center gap-3 border-t border-leaf/10 py-3 text-[15px] font-medium lg:gap-3.5 lg:py-4 lg:text-[17px]">
                    <Icon size={20} className="shrink-0 text-olive" aria-hidden /> {f}
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    </Section>
  );
}

function RoomPhotos({ photos }: { photos: readonly PhotoType[] }) {
  const [emblaRef, embla] = useEmblaCarousel({ loop: false });
  const [index, setIndex] = useState(0);

  const onSelect = useCallback(() => embla && setIndex(embla.selectedScrollSnap()), [embla]);
  useEffect(() => {
    if (!embla) return;
    embla.on("select", onSelect);
    return () => {
      embla.off("select", onSelect);
    };
  }, [embla, onSelect]);

  return (
    <div className="relative h-[260px] overflow-hidden rounded-tile sm:h-[340px] md:h-[440px] lg:h-[520px]">
      <div ref={emblaRef} className="h-full overflow-hidden">
        <div className="flex h-full">
          {photos.map((p) => (
            <div key={p.id} className="relative h-full min-w-0 flex-[0_0_100%]">
              <Photo photo={p} sizes="(min-width: 1024px) 760px, 100vw" />
            </div>
          ))}
        </div>
      </div>
      {photos.length > 1 && (
        <div className="absolute inset-x-0 bottom-5 flex justify-center gap-1.5">
          {photos.map((p, i) => (
            <button
              key={p.id}
              type="button"
              aria-label={`Photo ${i + 1} of ${photos.length}`}
              onClick={() => embla?.scrollTo(i)}
              className="grid size-11 place-items-center"
            >
              <span className={clsx("size-2 rounded-full", i === index ? "bg-white" : "bg-white/50")} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
