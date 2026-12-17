"use client";

import { Children, useEffect, useRef, useState } from "react";
import clsx from "clsx";

/** Literal class sets per breakpoint, so Tailwind can see them. */
const wide = {
  md: { row: "md:mx-0 md:overflow-visible md:px-0", item: "md:w-auto", dots: "md:hidden" },
  lg: {
    row: "md:-mx-10 md:scroll-px-10 md:px-10 lg:mx-0 lg:overflow-visible lg:px-0",
    item: "lg:w-auto",
    dots: "lg:hidden",
  },
} as const;

/**
 * Phone swipe row (Figma mobile rule: next card peeks so it reads as swipeable).
 * Native horizontal scroll with snap, plus position dots. On `md` and up the
 * children are laid out by `desktopClassName` instead (e.g. a grid);
 * with `from="lg"` tablets keep swiping and the grid starts at `lg`.
 */
export function SwipeRow({
  children,
  label,
  itemClassName = "w-[calc(100%-58px)]",
  desktopClassName,
  dots = true,
  from = "md",
}: {
  children: React.ReactNode;
  label: string;
  itemClassName?: string;
  desktopClassName?: string;
  dots?: boolean;
  from?: keyof typeof wide;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [scrollable, setScrollable] = useState(true);
  const items = Children.toArray(children);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => {
      const first = el.firstElementChild as HTMLElement | null;
      if (!first) return;
      const step = first.offsetWidth + 12;
      setActive(Math.min(items.length - 1, Math.round(el.scrollLeft / step)));
    };
    const onResize = () => setScrollable(el.scrollWidth > el.clientWidth + 1);
    onResize();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [items.length]);

  return (
    <div>
      <div
        ref={ref}
        role={scrollable ? "region" : undefined}
        aria-label={scrollable ? label : undefined}
        tabIndex={scrollable ? 0 : undefined}
        className={clsx(
          "no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-5 px-5",
          desktopClassName && wide[from].row,
          desktopClassName,
        )}
      >
        {items.map((child, i) => (
          <div key={i} className={clsx("shrink-0 snap-start", itemClassName, desktopClassName && wide[from].item)}>
            {child}
          </div>
        ))}
      </div>
      {dots && items.length > 1 && (
        <div className={clsx("mt-4 flex gap-1.5", desktopClassName && wide[from].dots)} aria-hidden>
          {items.map((_, i) => (
            <span
              key={i}
              className={clsx(
                "h-1.5 rounded-full transition-all duration-300",
                i === active ? "w-6 bg-leaf" : "w-1.5 bg-leaf/25",
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
}
