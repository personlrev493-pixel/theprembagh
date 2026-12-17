import clsx from "clsx";

const tones = {
  wash: "",
  white: "bg-white",
  leaf: "on-dark bg-leaf text-white",
} as const;

/** Page section: 1200px content; vertical padding 56px on phones, 80px on tablets, 128px on desktop. */
export function Section({
  id,
  tone = "wash",
  className,
  innerClassName,
  children,
}: {
  id?: string;
  tone?: keyof typeof tones;
  className?: string;
  innerClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={clsx("px-5 py-14 md:px-10 md:py-20 lg:py-32", tones[tone], className)}>
      <div className={clsx("mx-auto max-w-[1200px]", innerClassName)}>{children}</div>
    </section>
  );
}

export function SectionHeading({
  children,
  className,
  as: Tag = "h2",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "h2" | "h3";
}) {
  return <Tag className={clsx("type-section max-w-[640px]", className)}>{children}</Tag>;
}

/** Heading on the left, supporting text or an action on the right, bottoms aligned (Figma section headers). */
export function SectionHeader({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={clsx("flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-10", className)}>
      {children}
    </div>
  );
}
