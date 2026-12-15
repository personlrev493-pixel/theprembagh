import { instagramLink, navItems, site, whatsappLink } from "@/config/site";

/** 11 Footer (Figma 16:538). Dark ink background with the oversized sage wordmark. */
export function Footer() {
  return (
    <footer className="overflow-hidden bg-ink px-5 pt-20 pb-28 text-white md:px-10 md:pb-0">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-col justify-between gap-8 md:flex-row">
          <div className="leading-[1.8] text-white/75">
            <p>Farm stay in {site.location.replace(", India", "")}</p>
            <p className="flex gap-3">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-white">WhatsApp</a>|
              <a href={`mailto:${site.contact.email}`} className="hover:text-white">Email</a>|
              <a href={instagramLink} target="_blank" rel="noopener noreferrer" className="hover:text-white">Instagram</a>
            </p>
          </div>
          <ul className="flex flex-wrap gap-6 font-medium">
            {navItems.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="hover:text-butter">{item.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <p
          aria-hidden
          className="mt-10 font-display text-[16vw] leading-[0.85] font-light tracking-[-0.06em] whitespace-nowrap text-sage lg:text-[232px]"
        >
          {site.name}
        </p>
      </div>
    </footer>
  );
}
