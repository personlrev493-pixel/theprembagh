import { Clock } from "lucide-react";
import clsx from "clsx";
import { highlights } from "@/content/copy";
import { site } from "@/config/site";
import { Photo } from "@/components/ui/Photo";
import { Section, SectionHeader, SectionHeading } from "@/components/ui/Section";
import { SwipeRow } from "@/components/ui/SwipeRow";

type Tile = (typeof highlights.tiles)[number];

/**
 * 02 Stay · highlights (Figma 16:60 bento, 17:26 phone swipe cards).
 * Phone: swipe cards. Tablet: two-column grid. Desktop: the Figma bento.
 * Hover a tile: photo eases to 1.04 (300ms). No entrance animation: it stays calm.
 */
export function Highlights() {
  const [pool, jacuzzi, rain, garden, views, projector] = highlights.tiles;

  return (
    <Section id="stay">
      <SectionHeader>
        <SectionHeading>{highlights.heading}</SectionHeading>
        <p className="type-body max-w-[380px] text-leaf/75 max-lg:hidden">{highlights.intro}</p>
      </SectionHeader>

      {/* Phone: swipe cards */}
      <div className="mt-6 md:hidden">
        <SwipeRow label="Highlights">
          {highlights.tiles.map((t) => (
            <BentoTile key={t.key} tile={t} className="h-[340px]" />
          ))}
        </SwipeRow>
      </div>

      {/* Tablet: two columns, the pool and garden across both */}
      <div className="mt-10 hidden grid-cols-2 gap-4 md:grid lg:hidden">
        <BentoTile tile={pool} className="col-span-2 h-[380px]" large />
        <BentoTile tile={jacuzzi} className="h-[260px]" />
        <BentoTile tile={rain} className="h-[260px]" />
        <BentoTile tile={garden} className="col-span-2 h-[300px]" />
        <BentoTile tile={views} className="h-[260px]" />
        <BentoTile tile={projector} className="h-[260px]" />
      </div>

      {/* Desktop: bento */}
      <div className="mt-12 hidden gap-5 lg:grid lg:grid-cols-2">
        <BentoTile tile={pool} className="h-[580px]" large />
        <div className="grid grid-cols-2 grid-rows-2 gap-5">
          <BentoTile tile={jacuzzi} />
          <BentoTile tile={rain} />
          <BentoTile tile={garden} className="col-span-2" />
        </div>
      </div>

      <div className="mt-4 grid gap-5 lg:mt-5 lg:grid-cols-3">
        <BentoTile tile={views} className="h-[320px] max-lg:hidden" />
        <BentoTile tile={projector} className="h-[320px] max-lg:hidden" />
        <div className="flex flex-col justify-between gap-6 rounded-tile bg-sage p-6 md:flex-row md:items-end md:p-8 lg:h-[320px] lg:flex-col lg:items-stretch lg:gap-8 lg:p-9">
          <p className="max-w-[460px] font-display text-[22px] leading-[1.25] font-light md:text-[26px] lg:text-[30px]">{highlights.facts}</p>
          <ul className="shrink-0 space-y-2 text-[14px] font-medium md:text-[15px]">
            <li className="flex items-center gap-2.5">
              <Clock size={18} className="text-olive" aria-hidden /> Check-in after {site.checkIn}
            </li>
            <li className="flex items-center gap-2.5">
              <Clock size={18} className="text-olive" aria-hidden /> Check-out before {site.checkOut}
            </li>
          </ul>
        </div>
      </div>
    </Section>
  );
}

function BentoTile({ tile, className, large }: { tile: Tile; className?: string; large?: boolean }) {
  return (
    <figure className={clsx("group relative isolate overflow-hidden rounded-tile", className)}>
      <div className="absolute inset-0 rounded-[inherit] transition-transform duration-300 ease-out group-hover:scale-[1.04]">
        <Photo photo={tile.photo} sizes="(min-width: 768px) 50vw, 85vw" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent from-50% to-leaf/70" />
      <figcaption className="absolute inset-x-5 bottom-5 text-white md:inset-x-6 lg:inset-x-7 lg:bottom-6">
        <span className={clsx("font-display block leading-[1.15]", large ? "text-[22px] md:text-[30px] lg:text-[36px]" : "text-[22px] lg:text-[26px]")}>
          {tile.title}
        </span>
        {"text" in tile && <span className="mt-1 block text-[14px] leading-normal text-white/88 lg:mt-1.5 lg:text-[15px]">{tile.text}</span>}
      </figcaption>
    </figure>
  );
}
