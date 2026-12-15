"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BedDouble, Snowflake, Tv } from "lucide-react";
import { rooms } from "@/content/copy";
import { Photo } from "@/components/ui/Photo";
import { Section, SectionHeading } from "@/components/ui/Section";

const featureIcons = [BedDouble, Tv, Snowflake];

/**
 * 04 Rooms · tabs (Figma 16:153).
 * Clicking a tab crossfades the photo and details.
 * TODO (build step): per-room photo carousel (the 3 dots under the photo) with Embla.
 */
export function Rooms() {
  const [active, setActive] = useState(0);
  const room = rooms.list[active];

  return (
    <Section id="rooms">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading>{rooms.heading}</SectionHeading>
        <div role="tablist" className="flex gap-1.5 self-start rounded-full bg-white p-1.5 md:self-auto">
          {rooms.list.map((r, i) => (
            <button
              key={r.name}
              role="tab"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              className={`rounded-full px-6 py-3 text-base font-medium ${i === active ? "bg-ink text-white" : "text-ink"}`}
            >
              {r.name}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={room.name}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="mt-10 grid gap-5 md:grid-cols-[760px_1fr]"
        >
          <div className="relative h-[320px] overflow-hidden rounded-[24px] md:h-[520px]">
            <Photo photo={room.photo} sizes="(min-width: 768px) 760px, 100vw" />
          </div>
          <div className="flex flex-col justify-between rounded-[24px] bg-white p-10">
            <div>
              <h3 className="font-display text-[44px] leading-tight font-light">{room.name}</h3>
              <p className="mt-3 text-lg text-ink/75">{room.text}</p>
            </div>
            <ul className="mt-8 divide-y divide-ink/10">
              {room.features.map((f, i) => {
                const Icon = featureIcons[i] ?? BedDouble;
                return (
                  <li key={f} className="flex items-center gap-3.5 py-4 text-[17px]">
                    <Icon size={22} /> {f}
                  </li>
                );
              })}
            </ul>
          </div>
        </motion.div>
      </AnimatePresence>
    </Section>
  );
}
