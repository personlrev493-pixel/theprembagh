import { story } from "@/content/copy";
import { photos } from "@/content/photos";
import { site } from "@/config/site";
import { Photo } from "@/components/ui/Photo";
import { Section } from "@/components/ui/Section";
import { ScrollRevealQuote } from "@/components/motion/ScrollRevealQuote";

/**
 * 03 Story (Figma 16:130).
 * Signature moment: the quote fills from grey to ink word by word as you scroll.
 */
export function Story() {
  const sizes = ["h-[210px] w-[300px]", "h-[210px] w-[210px]", "h-[210px] w-[300px]"];

  return (
    <Section>
      <ScrollRevealQuote
        text={`“${story.quote}”`}
        className="mx-auto max-w-[1060px] text-center font-display text-[32px] leading-[1.2] font-light md:text-[52px]"
      />
      <p className="mt-12 text-center text-[15px] font-medium text-ink/70">{story.quoteBy}</p>

      <div className="mt-12 flex justify-center gap-5 overflow-x-auto">
        {story.photos.map((photo, i) => (
          <div key={photo.id} className={`relative shrink-0 overflow-hidden rounded-[20px] ${sizes[i]}`}>
            <Photo photo={photo} sizes="300px" />
          </div>
        ))}
      </div>

      <div className="mt-12 grid gap-10 md:grid-cols-[360px_1fr] md:gap-14">
        <div className="flex items-center gap-4 rounded-[20px] bg-white p-5">
          <div className="relative size-[72px] shrink-0 overflow-hidden rounded-full">
            <Photo photo={photos.P18} sizes="72px" />
          </div>
          <div>
            <p className="font-display text-[24px] leading-tight">{site.hosts}</p>
            <p className="text-[15px] text-ink/70">{story.hostRole}</p>
          </div>
        </div>
        <p className="text-lg leading-relaxed text-ink/80">{story.body}</p>
      </div>
    </Section>
  );
}
