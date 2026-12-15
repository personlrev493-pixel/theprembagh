import { Clock } from "lucide-react";
import clsx from "clsx";
import { highlights } from "@/content/copy";
import { site } from "@/config/site";
import { Photo } from "@/components/ui/Photo";
import { Section, SectionHeading } from "@/components/ui/Section";

type Tile = (typeof highlights.tiles)[number];

/**
 * 02 Stay · highlights bento (Figma 16:60).
 * Hover a tile: photo eases to 1.04 scale (300ms). No entrance animation.
 */
export function Highlights() {
  const [pool, jacuzzi, rain, garden, dining, projector] = highlights.tiles;

  return (
    <Section id="stay">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading className="max-w-[640px]">{highlights.heading}</SectionHeading>
        <p className="max-w-[380px] text-lg leading-relaxed text-ink/75">{highlights.intro}</p>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-2">
        <BentoTile tile={pool} className="h-[420px] md:h-[580px]" large />
        <div className="grid grid-cols-2 gap-5">
          <BentoTile tile={jacuzzi} className="h-[220px] md:h-[280px]" />
          <BentoTile tile={rain} className="h-[220px] md:h-[280px]" />
          <BentoTile tile={garden} className="col-span-2 h-[260px] md:h-[280px]" />
        </div>
      </div>

      <div className="mt-5 grid gap-5 md:grid-cols-3">
        <BentoTile tile={dining} className="h-[320px]" />
        <BentoTile tile={projector} className="h-[320px]" />
        <div className="flex h-[320px] flex-col justify-between rounded-[24px] bg-sage p-9">
          <p className="font-display text-[30px] leading-[1.22] font-light">{highlights.facts}</p>
          <ul className="space-y-2 text-[15px] font-medium">
            <li className="flex items-center gap-2.5">
              <Clock size={18} /> Check-in after {site.checkIn}
            </li>
            <li className="flex items-center gap-2.5">
              <Clock size={18} /> Check-out before {site.checkOut}
            </li>
          </ul>
        </div>
      </div>
    </Section>
  );
}

function BentoTile({ tile, className, large }: { tile: Tile; className?: string; large?: boolean }) {
  return (
    <figure className={clsx("group relative overflow-hidden rounded-[24px]", className)}>
      <div className="absolute inset-0 transition-transform duration-300 ease-out group-hover:scale-[1.04]">
        <Photo photo={tile.photo} sizes="(min-width: 768px) 50vw, 100vw" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-ink/0 from-50% to-ink/70" />
      <figcaption className="absolute inset-x-7 bottom-6 text-white">
        <span className={clsx("font-display block leading-[1.15]", large ? "text-[36px]" : "text-[26px]")}>
          {tile.title}
        </span>
        {"text" in tile && <span className="mt-1.5 block text-[15px] text-white/90">{tile.text}</span>}
      </figcaption>
    </figure>
  );
}
