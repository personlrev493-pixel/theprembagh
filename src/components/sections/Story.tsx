import clsx from "clsx";
import { story } from "@/content/copy";
import { photos } from "@/content/photos";
import { site } from "@/config/site";
import { Photo } from "@/components/ui/Photo";
import { Section } from "@/components/ui/Section";
import { ScrollRevealQuote } from "@/components/motion/ScrollRevealQuote";

/** Pill widths per photo: phone (swipe row), tablet, desktop. The middle one is a circle. */
const pillSizes = [
  "w-[180px] md:w-[240px] lg:w-[300px]",
  "w-[124px] md:w-[170px] lg:w-[210px]",
  "w-[180px] md:w-[240px] lg:w-[300px]",
];

/**
 * 03 Story on white (Figma 16:130).
 * Signature moment: the guest quote fills from grey to ink word by word as you scroll.
 */
export function Story() {
  return (
    <Section tone="white" innerClassName="flex flex-col items-center gap-8 md:gap-10 lg:gap-12">
      <figure className="flex flex-col items-center gap-5 md:gap-8 lg:gap-12">
        <blockquote>
          <ScrollRevealQuote text={`“${story.quote}”`} className="type-quote max-w-[1060px] text-center" />
        </blockquote>
        <figcaption className="text-[14px] font-medium text-olive md:text-[15px]">{story.quoteBy}</figcaption>
      </figure>

      <div className="no-scrollbar -mx-5 flex w-[calc(100%+40px)] gap-3 overflow-x-auto px-5 md:mx-0 md:w-auto md:justify-center md:gap-5 md:overflow-visible md:px-0">
        {story.photos.map((photo, i) => (
          <div
            key={photo.id}
            className={clsx("relative h-[124px] shrink-0 overflow-hidden rounded-full md:h-[170px] lg:h-[210px]", pillSizes[i])}
          >
            <Photo photo={photo} sizes="(min-width: 1024px) 300px, 240px" />
          </div>
        ))}
      </div>

      <div className="grid w-full gap-6 md:gap-8 lg:grid-cols-[360px_1fr] lg:gap-14">
        <div className="flex items-center gap-4 self-start rounded-tile bg-wash p-4 md:max-w-[360px] md:p-5">
          <div className="relative size-14 shrink-0 overflow-hidden rounded-full md:size-[72px]">
            <Photo photo={photos.P18} sizes="72px" bare />
          </div>
          <div>
            <p className="font-display text-xl leading-tight md:text-2xl">{site.hosts}</p>
            <p className="mt-1 text-[14px] font-medium text-olive md:text-[15px]">{story.hostRole}</p>
          </div>
        </div>
        <p className="type-body max-w-[780px] text-leaf/75">{story.body}</p>
      </div>
    </Section>
  );
}
