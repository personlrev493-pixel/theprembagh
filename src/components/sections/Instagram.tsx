import { Camera, Play } from "lucide-react";
import { instagramLink, site } from "@/config/site";
import { Section, SectionHeading } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";

/**
 * 07 Instagram · posts and reels (Figma 16:337).
 * Layout: reel (9:16) · 2×2 posts · reel, with arrows to scroll.
 * TODO (build step): pull the live feed from an Instagram embed service (e.g. Behold)
 * once the handle is known, and make the row an Embla carousel.
 */
const slots = ["IG1", "IG2", "IG3", "IG4", "IG5", "IG6"];

export function Instagram() {
  return (
    <Section id="instagram">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-[640px]">
          <SectionHeading>Follow along on Instagram</SectionHeading>
          <p className="mt-4 text-lg text-ink/75">Reels and posts from recent stays, pulled live from our account.</p>
        </div>
        <ButtonLink href={instagramLink} external className="self-start md:self-auto">
          <Camera size={20} /> Follow on Instagram
        </ButtonLink>
      </div>

      <div className="mt-10 grid gap-[34px] md:grid-cols-[300px_1fr_300px]">
        <Reel id={slots[0]} />
        <div className="grid grid-cols-2 gap-4">
          {slots.slice(1, 5).map((id) => (
            <Placeholder key={id} id={id} label="Instagram post (1:1)" className="aspect-square" />
          ))}
        </div>
        <Reel id={slots[5]} />
      </div>

      <p className="mt-10 text-base font-medium">@{site.instagram.handle}</p>
    </Section>
  );
}

function Reel({ id }: { id: string }) {
  return (
    <div className="relative">
      <Placeholder id={id} label="Instagram reel (9:16)" className="aspect-[9/16]" />
      <span className="absolute top-1/2 left-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/90">
        <Play size={22} className="fill-ink" />
      </span>
      <span className="absolute top-[18px] left-[18px] rounded-full bg-white/90 px-3 py-1.5 text-[13px] font-medium">Reel</span>
    </div>
  );
}

function Placeholder({ id, label, className }: { id: string; label: string; className: string }) {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-[20px] border border-dashed border-olive/35 bg-sage-light text-olive ${className}`}
    >
      <span className="text-[13px] font-bold tracking-[0.08em]">PHOTO {id}</span>
      <span className="text-[11px]">{label}</span>
    </div>
  );
}
