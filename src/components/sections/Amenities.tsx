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
 * 05 Amenities (Figma 16:195).
 * Title column stays sticky while the list scrolls past.
 */
export function Amenities() {
  return (
    <Section id="amenities">
      <div className="grid gap-12 md:grid-cols-[380px_1fr] md:gap-20">
        <div className="md:sticky md:top-32 md:self-start">
          <SectionHeading>{amenities.heading}</SectionHeading>
          <p className="mt-5 text-lg text-ink/75">{amenities.intro}</p>
        </div>
        <ul className="grid gap-x-6 sm:grid-cols-2">
          {amenities.list.map((a) => {
            const Icon = icons[a.icon];
            return (
              <li key={a.label} className="flex items-center gap-4 border-b border-ink/10 py-[18px] text-[17px]">
                <span className="grid size-11 place-items-center rounded-full bg-sage">
                  <Icon size={20} />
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
