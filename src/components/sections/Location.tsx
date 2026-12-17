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
        <div className="relative h-[260px] overflow-hidden rounded-tile md:absolute md:inset-0 md:h-full md:rounded-none">
          {site.map.embedSrc ? (
            <iframe
              src={site.map.embedSrc}
              title={`Map showing ${site.name}`}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              className="absolute inset-0 size-full border-0"
            />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 rounded-[inherit] border border-dashed border-placeholder-ink/35 bg-placeholder text-center text-placeholder-ink">
              <span className="text-[13px] font-bold tracking-[0.08em]">MAP</span>
              <span className="text-[11px]">Google Map embed, pin on {site.name}</span>
            </div>
          )}
        </div>

        <div className="mt-3 rounded-tile bg-white p-5 md:absolute md:top-8 md:left-8 md:mt-0 md:w-[400px] md:p-8 lg:top-10 lg:left-10 lg:w-[440px] lg:p-10">
          <h2 className="font-display text-[26px] leading-[1.12] font-light md:text-[34px] lg:text-[40px]">{location.heading}</h2>
          <p className="mt-3 text-[15px] leading-[1.6] text-leaf/75 md:mt-4 md:text-base lg:text-[17px]">{location.text}</p>
          <p className="mt-4 flex items-center gap-2.5 text-[15px] font-semibold md:mt-5 md:text-base">
            <MapPin size={20} className="text-bougainvillea" aria-hidden /> {site.location}
          </p>
          <ButtonLink href={site.map.directionsUrl} external className="mt-5 max-md:w-full md:mt-6">
            Get directions <ArrowUpRight size={18} aria-hidden />
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
