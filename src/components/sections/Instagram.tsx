import { ArrowLeft, ArrowRight, Play } from "lucide-react";
import clsx from "clsx";
import { instagram } from "@/content/copy";
import { instagramLink, site } from "@/config/site";
import { Section, SectionHeader, SectionHeading } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { InstagramIcon } from "@/components/ui/icons";
import { SwipeRow } from "@/components/ui/SwipeRow";

/**
 * 07 Instagram · posts and reels (Figma 16:337 desktop, 17:221 phone).
 * Desktop: reel · 2×2 posts · reel, arrows page through older posts.
 * Phone: swipeable reels row, 3×2 post grid, full-width Follow button.
 * TODO: feed these from an Instagram embed (e.g. Behold) once the handle is known;
 * until then the slots are placeholders and the arrows are disabled.
 */
export function Instagram() {
  return (
    <Section id="instagram">
      <SectionHeader>
        <div className="max-w-[640px]">
          <SectionHeading>{instagram.heading}</SectionHeading>
          <p className="type-body mt-3 max-w-[560px] text-leaf/75 md:mt-4">{instagram.intro}</p>
        </div>
        <FollowButton className="max-md:hidden" />
      </SectionHeader>

      {/* Phone */}
      <div className="mt-6 md:hidden">
        <SwipeRow label="Instagram reels" itemClassName="w-[180px]" dots={false}>
          <Reel id="IG1" />
          <Reel id="IG6" />
        </SwipeRow>
        <div className="mt-4 grid grid-cols-3 gap-1.5">
          {["IG2", "IG3", "IG4", "IG5", "IG7", "IG8"].map((id) => (
            <PostSlot key={id} id={id} compact />
          ))}
        </div>
        <FollowButton className="mt-6 w-full" />
      </div>

      {/* Desktop */}
      <div className="mt-8 hidden grid-cols-[300fr_532fr_300fr] gap-5 md:grid lg:mt-10 lg:gap-[34px]">
        <Reel id="IG1" />
        <div className="grid grid-cols-2 content-between gap-4">
          {["IG2", "IG3", "IG4", "IG5"].map((id) => (
            <PostSlot key={id} id={id} />
          ))}
        </div>
        <Reel id="IG6" />
      </div>

      <div className="mt-6 hidden items-center justify-between md:flex lg:mt-10">
        <a href={instagramLink} target="_blank" rel="noopener noreferrer" className="inline-block py-2.5 text-base font-medium text-olive hover:text-leaf">
          @{site.instagram.handle}
        </a>
        <div className="flex gap-2.5">
          <ArrowButton label="Newer posts" disabled>
            <ArrowLeft size={20} aria-hidden />
          </ArrowButton>
          <ArrowButton label="Older posts" disabled>
            <ArrowRight size={20} aria-hidden />
          </ArrowButton>
        </div>
      </div>
    </Section>
  );
}

function FollowButton({ className }: { className?: string }) {
  return (
    <ButtonLink href={instagramLink} variant="bougainvillea" external className={className}>
      <InstagramIcon size={20} /> Follow on Instagram
    </ButtonLink>
  );
}

function Reel({ id }: { id: string }) {
  return (
    <div className="relative aspect-[9/16] overflow-hidden rounded-card">
      <Slot id={id} label="Instagram reel (9:16)" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent from-55% to-leaf/70" />
      <span className="absolute top-3 left-3 rounded-full bg-white px-2.5 py-1 text-[12px] font-semibold lg:top-4 lg:left-4 lg:px-3 lg:py-1.5 lg:text-[13px]">Reel</span>
      <span className="absolute top-1/2 left-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white lg:size-14" aria-hidden>
        <Play size={22} className="fill-leaf" />
      </span>
      <p className="absolute inset-x-4 bottom-4 text-[13px] font-medium text-white lg:inset-x-5 lg:bottom-6 lg:text-[15px]">Reel caption from Instagram</p>
    </div>
  );
}

function PostSlot({ id, compact }: { id: string; compact?: boolean }) {
  return (
    <div className={clsx("relative aspect-square overflow-hidden", compact ? "rounded-[10px]" : "rounded-card")}>
      <Slot id={id} label={compact ? "" : "Instagram post (1:1)"} />
    </div>
  );
}

function Slot({ id, label }: { id: string; label: string }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 rounded-[inherit] border border-dashed border-placeholder-ink/35 bg-placeholder text-center text-placeholder-ink">
      {label && (
        <>
          <span className="text-[13px] font-bold tracking-[0.08em]">PHOTO {id}</span>
          <span className="text-[11px]">{label}</span>
        </>
      )}
    </div>
  );
}

function ArrowButton({ label, disabled, children }: { label: string; disabled?: boolean; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      className="grid size-[52px] place-items-center rounded-full border border-leaf/15 bg-white transition-colors hover:border-leaf/40 disabled:opacity-50"
    >
      {children}
    </button>
  );
}
