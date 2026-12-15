"use client";

import { useEffect, useState } from "react";
import { MessageCircle, Star } from "lucide-react";
import { heroSlides } from "@/content/photos";
import { site, whatsappLink } from "@/config/site";
import { Photo } from "@/components/ui/Photo";
import { ButtonLink } from "@/components/ui/Button";

/**
 * 01 Hero · inset slideshow (Figma 16:4).
 * TODO (build step): each slide wipes up from the bottom (Motion clip-path), slow-spinning
 * rating badge (24s loop), slide picker thumbnails with progress.
 */
export function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActive((i) => (i + 1) % heroSlides.length), 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="top" className="px-2.5 pt-2.5 md:px-5 md:pt-5">
      <div className="relative h-[calc(100dvh-20px)] max-h-[860px] min-h-[640px] overflow-hidden rounded-[28px] text-white">
        {heroSlides.map((slide, i) => (
          <div key={slide.label} className={i === active ? "opacity-100" : "opacity-0"}>
            <Photo photo={slide.photo} priority={i === 0} />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-ink/10 via-transparent to-ink/70" />

        <div className="absolute inset-x-5 bottom-8 md:inset-x-16 md:bottom-16 md:max-w-[900px]">
          <h1 className="font-display text-[52px] leading-[1] font-light tracking-[-0.03em] md:text-[96px]">
            Slow, sunny days
            <br />
            at {site.name}
          </h1>
          <p className="mt-6 max-w-[600px] text-lg text-white/85 md:text-xl">
            A farm stay in Boraj, just outside Jaipur. {/* TODO: full subline from Figma */}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <ButtonLink href="#enquire" variant="light">
              Check your dates
            </ButtonLink>
            <ButtonLink href={whatsappLink()} variant="whatsapp" external>
              <MessageCircle size={18} /> WhatsApp us
            </ButtonLink>
          </div>
        </div>

        {/* Slide picker (desktop) */}
        <div className="absolute right-12 bottom-16 hidden gap-2.5 lg:flex">
          {heroSlides.map((slide, i) => (
            <button
              key={slide.label}
              type="button"
              onClick={() => setActive(i)}
              className={`w-[120px] text-left text-[13px] ${i === active ? "opacity-100" : "opacity-60"}`}
            >
              <span className="relative block h-[76px] overflow-hidden rounded-xl">
                <Photo photo={slide.photo} sizes="120px" />
              </span>
              <span className="mt-2 block">{slide.label}</span>
            </button>
          ))}
        </div>

        {/* Rating badge */}
        <div className="absolute top-[120px] right-12 hidden size-32 flex-col items-center justify-center rounded-full bg-white/95 text-ink lg:flex">
          <span className="font-display text-[40px] leading-none">{site.airbnb.rating.toFixed(1)}</span>
          <span className="mt-1 flex gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={12} className="fill-ink" />
            ))}
          </span>
          <span className="mt-1 text-[11px]">Airbnb guests</span>
        </div>
      </div>
    </section>
  );
}
