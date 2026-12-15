import { Star } from "lucide-react";
import { reviews } from "@/content/copy";
import { site } from "@/config/site";
import { Section, SectionHeading } from "@/components/ui/Section";

/** 08 Reviews (Figma 16:396). Three cards; on mobile they become a swipe row. */
export function Reviews() {
  return (
    <Section id="reviews">
      <div className="flex items-end justify-between gap-6">
        <SectionHeading>{reviews.heading}</SectionHeading>
        <p className="text-base whitespace-nowrap text-ink/70">
          {site.airbnb.reviewCount} reviews on Airbnb
        </p>
      </div>

      <div className="mt-10 flex snap-x gap-5 overflow-x-auto md:grid md:grid-cols-3 md:overflow-visible">
        {reviews.list.map((r) => (
          <article
            key={r.name}
            className="flex min-h-[360px] w-[85%] shrink-0 snap-start flex-col justify-between rounded-[24px] bg-white p-9 md:w-auto"
          >
            <div>
              <div className="flex gap-[3px]" aria-label="5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={16} className="fill-ink" />
                ))}
              </div>
              <p className="mt-3 text-lg leading-relaxed">{r.text}</p>
            </div>
            <div className="mt-8 flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-full bg-sage font-semibold">{r.name[0]}</span>
              <span>
                <span className="block font-semibold">{r.name}</span>
                <span className="block text-sm text-ink/60">{r.date}</span>
              </span>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
