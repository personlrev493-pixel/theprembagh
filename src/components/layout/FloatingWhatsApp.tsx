import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/config/site";

/** Desktop-only fixed WhatsApp button, bottom right (Figma 16:550). Mobile uses the bottom bar. */
export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed right-10 bottom-10 z-40 hidden size-16 place-items-center rounded-full bg-whatsapp text-ink shadow-lg transition-transform hover:scale-105 md:grid"
    >
      <MessageCircle size={30} />
    </a>
  );
}
