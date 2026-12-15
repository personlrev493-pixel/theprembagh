import clsx from "clsx";

/** Page section with the Figma desktop rhythm: 1200px content, 128px vertical padding. */
export function Section({
  id,
  className,
  children,
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={clsx("scroll-mt-24 px-5 py-20 md:px-10 lg:py-32", className)}>
      <div className="mx-auto max-w-[1200px]">{children}</div>
    </section>
  );
}

export function SectionHeading({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <h2
      className={clsx(
        "font-display text-[40px] font-light leading-[1.06] tracking-[-0.02em] text-ink md:text-[60px]",
        className,
      )}
    >
      {children}
    </h2>
  );
}
