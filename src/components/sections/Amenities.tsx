import {
  Bath, Bubbles, Car, Cctv, CloudRain, CookingPot, Film, Leaf, PawPrint,
  ShowerHead, Snowflake, Tv, UtensilsCrossed, WashingMachine, Waves, Wifi,
  type LucideIcon,
} from "lucide-react";
import { amenities } from "@/content/copy";
import { Section, SectionHeading } from "@/components/ui/Section";

const icons: Record<string, LucideIcon> = {
  Bath, Bubbles, Car, Cctv, CloudRain, CookingPot, Film, Leaf, PawPrint,
  ShowerHead, Snowflake, Tv, UtensilsCrossed, WashingMachine, Waves, Wifi,
};

/**
 * 05 Amenities on leaf green (Figma 16:195).
 * Desktop: title column stays sticky while the list scrolls past.
 * Phone: a compact two-column list; tablet: title on top, three columns.
 */
export function Amenities() {
  return (
    <Section id="amenities" tone="leaf">
      <div className="grid gap-6 md:gap-10 lg:grid-cols-[380px_1fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading>{amenities.heading}</SectionHeading>
          <p className="mt-3 text-[15px] text-white/65 md:mt-4 md:text-base lg:mt-5 lg:text-[17px]">{amenities.intro}</p>
        </div>
        <ul className="grid grid-cols-2 gap-x-4 md:grid-cols-3 md:gap-x-6 lg:grid-cols-2">
          {amenities.list.map((a) => {
            const Icon = icons[a.icon];
            return (
              <li key={a.label} className="flex items-center gap-2.5 border-b border-white/14 py-3 text-[14px] leading-snug font-medium md:gap-3 md:py-4 md:text-[15px] lg:gap-4 lg:py-[18px] lg:text-[17px]">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-olive text-haldi md:size-10 lg:size-11">
                  <Icon size={18} aria-hidden className="size-4 md:size-[18px] lg:size-5" />
                </span>
                {a.label}
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
