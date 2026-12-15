import clsx from "clsx";
import { story } from "@/content/copy";
import { photos } from "@/content/photos";
import { site } from "@/config/site";
import { Photo } from "@/components/ui/Photo";
import { Section } from "@/components/ui/Section";
import { ScrollRevealQuote } from "@/components/motion/ScrollRevealQuote";

const pillSizes = ["w-[300px]", "w-[210px]", "w-[300px]"];

/**
 * 03 Story on white (Figma 16:130).
 * Signature moment: the guest quote fills from grey to ink word by word as you scroll.
 */
export function Story() {
  return (
    <Section tone="white" innerClassName="flex flex-col items-center gap-10 md:gap-12">
      <figure className="flex flex-col items-center gap-6 md:gap-12">
        <blockquote>
          <ScrollRevealQuote text={`“${story.quote}”`} className="type-quote max-w-[1060px] text-center" />
        </blockquote>
        <figcaption className="text-[15px] font-medium text-olive">{story.quoteBy}</figcaption>
      </figure>

      <div className="no-scrollbar -mx-5 flex w-[calc(100%+40px)] gap-3 overflow-x-auto px-5 md:mx-0 md:w-auto md:justify-center md:gap-5 md:overflow-visible md:px-0">
        {story.photos.map((photo, i) => (
          <div
            key={photo.id}
            className={clsx("relative h-[150px] shrink-0 overflow-hidden rounded-full md:h-[210px]", pillSizes[i], i !== 1 ? "max-md:w-[214px]" : "max-md:w-[150px]")}
          >
            <Photo photo={photo} sizes="300px" />
          </div>
        ))}
      </div>

      <div className="grid w-full gap-8 md:grid-cols-[360px_1fr] md:gap-14">
        <div className="flex items-center gap-4 self-start rounded-tile bg-wash p-5">
          <div className="relative size-[72px] shrink-0 overflow-hidden rounded-full">
            <Photo photo={photos.P18} sizes="72px" bare />
          </div>
          <div>
            <p className="font-display text-2xl leading-tight">{site.hosts}</p>
            <p className="mt-1 text-[15px] font-medium text-olive">{story.hostRole}</p>
          </div>
        </div>
        <p className="type-body max-w-[780px] text-leaf/75">{story.body}</p>
      </div>
    </Section>
  );
}
