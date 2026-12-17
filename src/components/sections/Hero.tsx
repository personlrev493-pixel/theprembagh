"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Star } from "lucide-react";
import clsx from "clsx";
import { heroSlides } from "@/content/photos";
import { hero } from "@/content/copy";
import { site, whatsappLink } from "@/config/site";
import { Photo } from "@/components/ui/Photo";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/icons";

const INTERVAL = 6000;
const ease = [0.22, 1, 0.36, 1] as const;

/**
 * 01 Hero · inset slideshow (Figma 16:4 desktop, 17:10 phone).
 * Slides wipe up from the bottom every 6s; thumbnails (desktop) or swipe (phone) jump.
 * The headline lines rise from a mask once on load: the page's only load sequence.
 */
export function Hero() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const go = useCallback(
    (next: number) => {
      setActive((current) => {
        if (next === current) return current;
        setPrev(current);
        return next;
      });
    },
    [],
  );

  const restart = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    if (reduce) return;
    timer.current = setInterval(() => {
      setActive((current) => {
        setPrev(current);
        return (current + 1) % heroSlides.length;
      });
    }, INTERVAL);
  }, [reduce]);

  useEffect(() => {
    restart();
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [restart]);

  const jump = (i: number) => {
    go(i);
    restart();
  };

  return (
    <section id="top" aria-label="Welcome" className="px-3 md:px-5 lg:pt-5">
      <motion.div
        onPanEnd={(_, info) => {
          if (Math.abs(info.offset.x) < 50) return;
          const dir = info.offset.x < 0 ? 1 : -1;
          jump((active + dir + heroSlides.length) % heroSlides.length);
        }}
        className="relative h-[min(600px,calc(100svh-156px))] min-h-[480px] touch-pan-y overflow-hidden rounded-hero-sm text-white md:h-[min(860px,calc(100svh-104px))] md:min-h-[620px] lg:h-[min(860px,calc(100svh-40px))] lg:min-h-[680px] md:rounded-hero"
      >
        {/* Slides: the previous one stays underneath while the new one wipes up over it */}
        {prev !== null && (
          <div key={`prev-${prev}`} className="absolute inset-0">
            <Photo photo={heroSlides[prev].photo} sizes="100vw" />
          </div>
        )}
        <motion.div
          key={`active-${active}`}
          className="absolute inset-0"
          initial={prev === null || reduce ? false : { clipPath: "inset(100% 0 0 0)" }}
          animate={{ clipPath: "inset(0% 0 0 0)" }}
          transition={{ duration: 1.1, ease }}
        >
          <Photo photo={heroSlides[active].photo} sizes="100vw" priority={active === 0} />
        </motion.div>

        <div className="absolute inset-0 bg-gradient-to-b from-transparent from-30% to-leaf/80 md:from-leaf/30 md:via-transparent md:via-42% md:to-leaf/72" />

        {/* Rating badge, turns slowly (24s) */}
        <div className="absolute top-4 right-4 grid size-[76px] place-items-center rounded-full bg-haldi text-leaf md:top-8 md:right-8 md:size-28 lg:top-[120px] lg:right-12 lg:size-32">
          <div className="flex flex-col items-center motion-safe:animate-[spin_24s_linear_infinite]">
            <span className="font-display text-[22px] leading-none font-semibold md:text-[32px] lg:text-[38px]">
              {site.airbnb.rating.toFixed(1)}
            </span>
            <span className="mt-1 hidden gap-0.5 md:flex" aria-hidden>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={12} className="fill-bougainvillea text-bougainvillea" />
              ))}
            </span>
            <span className="mt-1 text-[9px] font-semibold md:text-[11px]">Airbnb guests</span>
          </div>
        </div>

        {/* Copy */}
        <div className="absolute inset-x-5 bottom-6 md:inset-x-10 md:bottom-10 lg:inset-x-16 lg:bottom-16">
          <h1 className="type-hero max-w-[900px] max-md:motion-safe:animate-hero-rise">
            {hero.headline.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.06em] max-md:inline max-md:overflow-visible">
                <motion.span
                  className="block max-md:inline"
                  initial={reduce ? false : { y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.15 + i * 0.12, ease }}
                >
                  {line}
                  {i === 0 && <span className="md:hidden"> </span>}
                </motion.span>
              </span>
            ))}
          </h1>
          <p className="mt-3 max-w-[600px] text-[15px] leading-normal text-white/90 md:mt-5 md:text-[17px] md:leading-[1.6] lg:mt-7 lg:text-[19px]">
            <span className="md:hidden">{hero.sublineShort}</span>
            <span className="hidden md:inline">{hero.subline}</span>
          </p>
          <div className="mt-6 hidden flex-wrap gap-3 md:flex lg:mt-7">
            <ButtonLink href="#enquire" variant="haldi" size="lg">
              Check your dates
            </ButtonLink>
            <ButtonLink href={whatsappLink()} variant="white" size="lg" external>
              <WhatsAppIcon size={18} className="text-whatsapp" /> WhatsApp us
            </ButtonLink>
          </div>

          {/* Phone and tablet: slide position */}
          <div className="mt-4 flex gap-1.5 md:mt-6 lg:hidden" aria-hidden>
            {heroSlides.map((s, i) => (
              <span
                key={s.label}
                className={clsx("h-[3px] rounded-full transition-all duration-300", i === active ? "w-8 bg-white" : "w-4 bg-white/45")}
              />
            ))}
          </div>
        </div>

        {/* Desktop: slide picker */}
        <div className="absolute right-12 bottom-16 hidden gap-2.5 lg:flex" role="group" aria-label="Choose a photo">
          {heroSlides.map((slide, i) => (
            <button
              key={slide.label}
              type="button"
              onClick={() => jump(i)}
              aria-pressed={i === active}
              className="group w-[120px] text-left"
            >
              <span
                className={clsx(
                  "relative block h-[76px] overflow-hidden rounded-[14px] border-2 transition-colors",
                  i === active ? "border-white" : "border-transparent group-hover:border-white/50",
                )}
              >
                <Photo photo={slide.photo} sizes="120px" bare decorative />
              </span>
              <span className={clsx("mt-2 block text-[13px] font-medium", i === active ? "text-white" : "text-white/70")}>
                {slide.label}
              </span>
            </button>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
