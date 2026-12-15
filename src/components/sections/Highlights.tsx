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
 * Hover a tile: photo eases to 1.04 (300ms). No entrance animation: it stays calm.
 */
export function Highlights() {
  const [pool, jacuzzi, rain, garden, dining, projector] = highlights.tiles;

  return (
    <Section id="stay">
      <SectionHeader>
        <SectionHeading>{highlights.heading}</SectionHeading>
        <p className="type-body max-w-[380px] text-leaf/75 max-md:hidden">{highlights.intro}</p>
      </SectionHeader>

      {/* Phone: swipe cards */}
      <div className="mt-8 md:hidden">
        <SwipeRow label="Highlights">
          {highlights.tiles.map((t) => (
            <BentoTile key={t.key} tile={t} className="h-[400px]" />
          ))}
        </SwipeRow>
      </div>

      {/* Desktop: bento */}
      <div className="mt-12 hidden gap-5 md:grid md:grid-cols-2">
        <BentoTile tile={pool} className="h-[580px]" large />
        <div className="grid grid-cols-2 grid-rows-2 gap-5">
          <BentoTile tile={jacuzzi} />
          <BentoTile tile={rain} />
          <BentoTile tile={garden} className="col-span-2" />
        </div>
      </div>

      <div className="mt-6 grid gap-5 md:mt-5 md:grid-cols-3">
        <BentoTile tile={dining} className="h-[320px] max-md:hidden" />
        <BentoTile tile={projector} className="h-[320px] max-md:hidden" />
        <div className="flex flex-col justify-between gap-8 rounded-tile bg-sage p-6 md:h-[320px] md:p-9">
          <p className="font-display text-[26px] leading-[1.22] font-light md:text-[30px]">{highlights.facts}</p>
          <ul className="space-y-2 text-[15px] font-medium">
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
      <figcaption className="absolute inset-x-5 bottom-5 text-white md:inset-x-7 md:bottom-6">
        <span className={clsx("font-display block leading-[1.15]", large ? "text-[26px] md:text-[36px]" : "text-[26px]")}>
          {tile.title}
        </span>
        {"text" in tile && <span className="mt-1.5 block text-[15px] leading-normal text-white/88">{tile.text}</span>}
      </figcaption>
    </figure>
  );
}
