import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/config/site";

/** Mobile-only fixed bar: "Check your dates" (to the enquiry form) + WhatsApp. */
export function MobileBottomBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2.5 border-t border-ink/10 bg-white/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
      <a
        href="#enquire"
        className="flex flex-1 items-center justify-center rounded-full bg-ink py-3.5 text-[15px] font-semibold text-white"
      >
        Check your dates
      </a>
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="grid size-[52px] place-items-center rounded-full bg-whatsapp text-ink"
      >
        <MessageCircle size={22} />
      </a>
    </div>
  );
}
