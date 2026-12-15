import { whatsappLink } from "@/config/site";
import { buttonClasses } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/icons";

/** Phones only (Figma 17:404): replaces the floating bubble, always in thumb reach. */
export function MobileBottomBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-2.5 border-t border-leaf/8 bg-white/95 px-5 pt-3 pb-[max(1.75rem,env(safe-area-inset-bottom))] backdrop-blur-md md:hidden">
      <a href="#enquire" className={buttonClasses("leaf", "lg", "flex-1 px-5 py-4 text-base font-bold")}>
        Check your dates
      </a>
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="grid size-[52px] shrink-0 place-items-center rounded-full bg-whatsapp text-leaf"
      >
        <WhatsAppIcon size={26} />
      </a>
    </div>
  );
}
