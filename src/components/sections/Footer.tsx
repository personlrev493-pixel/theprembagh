import { instagramLink, navItems, site, whatsappLink } from "@/config/site";

/** 11 Footer (Figma 16:538). Leaf green with the oversized sage wordmark. */
export function Footer() {
  const contact = [
    { label: "WhatsApp", href: whatsappLink(), external: true },
    { label: "Email", href: `mailto:${site.contact.email}`, external: false },
    { label: "Instagram", href: instagramLink, external: true },
  ];

  return (
    <footer className="on-dark overflow-hidden bg-leaf px-5 pt-14 pb-32 text-white md:px-10 md:pt-20 md:pb-0">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-col justify-between gap-8 md:flex-row">
          <div className="text-base leading-[1.8] text-white/75">
            <p>Farm stay in Boraj, Jaipur, Rajasthan</p>
            <p className="flex flex-wrap items-center gap-x-3">
              {contact.map((c, i) => (
                <span key={c.label} className="flex items-center gap-3">
                  {i > 0 && <span aria-hidden>|</span>}
                  <a
                    href={c.href}
                    {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="inline-block py-2.5 transition-colors hover:text-white"
                  >
                    {c.label}
                  </a>
                </span>
              ))}
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 text-base font-medium">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="inline-block py-2.5 transition-colors hover:text-haldi">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p
          aria-hidden
          className="mt-10 font-display text-[17.5vw] leading-[0.85] font-light tracking-[-0.06em] whitespace-nowrap text-sage md:text-[16vw] xl:text-[232px]"
        >
          {site.name}
        </p>
      </div>
    </footer>
  );
}
