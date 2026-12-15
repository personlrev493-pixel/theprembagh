import clsx from "clsx";

type Variant = "dark" | "light" | "whatsapp";

const styles: Record<Variant, string> = {
  dark: "bg-ink text-white hover:bg-olive",
  light: "bg-white text-ink hover:bg-cream",
  whatsapp: "bg-whatsapp text-ink hover:brightness-95",
};

/** Pill link-button used across the page. */
export function ButtonLink({
  href,
  variant = "dark",
  className,
  children,
  external,
}: {
  href: string;
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={clsx(
        "inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-4 text-[17px] font-semibold transition-colors",
        styles[variant],
        className,
      )}
    >
      {children}
    </a>
  );
}
