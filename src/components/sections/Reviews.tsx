import { Star } from "lucide-react";
import clsx from "clsx";
import { reviews } from "@/content/copy";
import { site } from "@/config/site";
import { Section, SectionHeader, SectionHeading } from "@/components/ui/Section";
import { SwipeRow } from "@/components/ui/SwipeRow";

const tones = { haldi: "bg-haldi", sage: "bg-sage", white: "bg-white" } as const;

/** 08 Reviews (Figma 16:396). Three cards in haldi, sage and white; a swipe row on phones and tablets. */
export function Reviews() {
  return (
    <Section id="reviews">
      <SectionHeader>
        <SectionHeading>{reviews.heading}</SectionHeading>
        {site.airbnb.url ? (
          <a
            href={site.airbnb.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[14px] font-medium whitespace-nowrap text-olive underline-offset-4 hover:underline md:text-[15px]"
          >
            {site.airbnb.reviewCount} reviews on Airbnb
          </a>
        ) : (
          <p className="text-[14px] font-medium whitespace-nowrap text-olive md:text-[15px]">{site.airbnb.reviewCount} reviews on Airbnb</p>
        )}
      </SectionHeader>

      <div className="mt-6 md:mt-8 lg:mt-10">
        <SwipeRow
          label="Guest reviews"
          from="lg"
          itemClassName="w-[calc(100%-58px)] md:w-[46%]"
          desktopClassName="lg:grid lg:grid-cols-3 lg:gap-5"
        >
          {reviews.list.map((r) => {
            const short = r.text.length < 60;
            return (
              <figure
                key={r.name}
                className={clsx("flex h-full min-h-[280px] flex-col justify-between rounded-tile p-6 md:min-h-[320px] md:p-7 lg:min-h-[360px] lg:p-9", tones[r.tone])}
              >
                <div>
                  <div className="flex gap-[3px]" role="img" aria-label="Rated 5 out of 5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={16} className="fill-bougainvillea text-bougainvillea" aria-hidden />
                    ))}
                  </div>
                  <blockquote
                    className={clsx(
                      "mt-3 font-display",
                      short ? "text-[24px] leading-[1.25] lg:text-[30px]" : "text-[17px] leading-[1.5] lg:text-[20px] lg:leading-[1.45]",
                    )}
                  >
                    {r.text}
                  </blockquote>
                </div>
                <figcaption className="mt-6 flex items-center gap-3 lg:mt-8">
                  <span className="grid size-10 place-items-center rounded-full bg-leaf text-[15px] font-semibold text-white" aria-hidden>
                    {r.name[0]}
                  </span>
                  <span>
                    <span className="block text-[15px] font-semibold">{r.name}</span>
                    <span className="block text-[13px] text-leaf/65">{r.date}</span>
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </SwipeRow>
      </div>
    </Section>
  );
}
