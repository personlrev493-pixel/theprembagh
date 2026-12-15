import { ArrowUpRight, MapPin } from "lucide-react";
import { location } from "@/content/copy";
import { site } from "@/config/site";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";

/** 09 Location (Figma 16:462). Google Map with a white card; on phones the card sits under the map. */
export function Location() {
  return (
    <Section id="location">
      <div className="relative overflow-hidden rounded-tile md:h-[540px] md:rounded-panel">
        <div className="relative h-[300px] overflow-hidden rounded-tile md:absolute md:inset-0 md:h-full md:rounded-none">
          {site.map.embedSrc ? (
            <iframe
              src={site.map.embedSrc}
              title={`Map showing ${site.name}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 size-full border-0"
            />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 rounded-[inherit] border border-dashed border-placeholder-ink/35 bg-placeholder text-center text-placeholder-ink">
              <span className="text-[13px] font-bold tracking-[0.08em]">MAP</span>
              <span className="text-[11px]">Google Map embed, pin on {site.name}</span>
            </div>
          )}
        </div>

        <div className="mt-3 rounded-tile bg-white p-6 md:absolute md:top-10 md:left-10 md:mt-0 md:w-[440px] md:p-10">
          <h2 className="font-display text-[32px] leading-[1.12] font-light md:text-[40px]">{location.heading}</h2>
          <p className="mt-4 text-base leading-[1.6] text-leaf/75 md:text-[17px]">{location.text}</p>
          <p className="mt-5 flex items-center gap-2.5 text-base font-semibold">
            <MapPin size={20} className="text-bougainvillea" aria-hidden /> {site.location}
          </p>
          <ButtonLink href={site.map.directionsUrl} external className="mt-6 max-md:w-full">
            Get directions <ArrowUpRight size={18} aria-hidden />
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
