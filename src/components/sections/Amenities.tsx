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
 * Title column stays sticky while the list scrolls past.
 */
export function Amenities() {
  return (
    <Section id="amenities" tone="leaf">
      <div className="grid gap-8 md:grid-cols-[380px_1fr] md:gap-20">
        <div className="md:sticky md:top-32 md:self-start">
          <SectionHeading>{amenities.heading}</SectionHeading>
          <p className="mt-4 text-base text-white/65 md:mt-5 md:text-[17px]">{amenities.intro}</p>
        </div>
        <ul className="grid gap-x-6 sm:grid-cols-2">
          {amenities.list.map((a) => {
            const Icon = icons[a.icon];
            return (
              <li key={a.label} className="flex items-center gap-4 border-b border-white/14 py-[18px] text-[17px] font-medium">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-olive text-haldi">
                  <Icon size={20} aria-hidden />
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
