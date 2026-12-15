import clsx from "clsx";

type Variant = "haldi" | "white" | "leaf" | "bougainvillea" | "whatsapp";
type Size = "lg" | "md";

const variants: Record<Variant, string> = {
  haldi: "bg-haldi text-leaf hover:brightness-105",
  white: "bg-white text-leaf hover:bg-wash",
  leaf: "bg-leaf text-white hover:bg-olive",
  bougainvillea: "bg-bougainvillea text-white hover:brightness-90",
  whatsapp: "bg-whatsapp text-leaf hover:brightness-95",
};

const sizes: Record<Size, string> = {
  lg: "min-h-[52px] px-8 py-[18px] text-[17px]", // hero CTAs
  md: "min-h-11 px-7 py-[14px] text-base", // section actions
};

export function buttonClasses(variant: Variant = "leaf", size: Size = "md", className?: string) {
  return clsx(
    "inline-flex items-center justify-center gap-2.5 rounded-full font-semibold whitespace-nowrap transition-colors duration-200",
    variants[variant],
    sizes[size],
    className,
  );
}

/** Pill link styled as a button. `external` opens in a new tab. */
export function ButtonLink({
  href,
  variant,
  size,
  className,
  children,
  external,
}: {
  href: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={buttonClasses(variant, size, className)}
    >
      {children}
    </a>
  );
}
