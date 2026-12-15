import { whatsappLink } from "@/config/site";
import { WhatsAppIcon } from "@/components/ui/icons";

/** Tablet and desktop: fixed WhatsApp bubble, bottom right (Figma 16:550). Phones use the bottom bar. */
export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed right-10 bottom-10 z-40 hidden size-16 place-items-center rounded-full bg-whatsapp text-leaf shadow-[0_10px_30px_-8px] shadow-leaf/40 transition-transform duration-200 hover:scale-105 md:grid"
    >
      <WhatsAppIcon size={30} />
    </a>
  );
}
