import { ArrowUpRight, MapPin } from "lucide-react";
import { location } from "@/content/copy";
import { site } from "@/config/site";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";

/** 09 Location (Figma 16:462). Google Map embed with a floating card. */
export function Location() {
  return (
    <Section id="location">
      <div className="relative overflow-hidden rounded-[28px] md:h-[540px]">
        {site.map.embedSrc ? (
          <iframe
            src={site.map.embedSrc}
            title={`Map of ${site.name}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[320px] w-full border-0 md:absolute md:inset-0 md:h-full"
          />
        ) : (
          <div className="flex h-[320px] flex-col items-center justify-center border border-dashed border-olive/35 bg-sage-light text-olive md:absolute md:inset-0 md:h-full">
            <span className="text-[13px] font-bold tracking-[0.08em]">MAP</span>
            <span className="text-[11px]">Add the Google Maps embed link in src/config/site.ts</span>
          </div>
        )}

        <div className="relative bg-white p-8 md:absolute md:top-10 md:left-10 md:w-[440px] md:rounded-[24px] md:p-10">
          <h2 className="font-display text-[40px] leading-[1.1] font-light">{location.heading}</h2>
          <p className="mt-4 text-[17px] text-ink/75">{location.text}</p>
          <p className="mt-5 flex items-center gap-2.5 font-medium">
            <MapPin size={20} /> {site.location}
          </p>
          <ButtonLink href={site.map.directionsUrl} external className="mt-6">
            Get directions <ArrowUpRight size={18} />
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
