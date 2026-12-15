import { MessageCircle } from "lucide-react";
import { enquiry } from "@/content/copy";
import { site, whatsappLink } from "@/config/site";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

/** 10 Enquiry (Figma 16:479). Dark card: intro + WhatsApp card on the left, Web3Forms form on the right. */
export function Enquiry() {
  return (
    <section id="enquire" className="scroll-mt-24 px-5 pb-20 md:px-10 lg:pb-32">
      <div className="mx-auto grid max-w-[1200px] gap-14 rounded-[32px] bg-olive p-7 text-white md:grid-cols-[420px_1fr] md:p-14">
        <div className="flex flex-col gap-6">
          <h2 className="font-display text-[44px] leading-[1.06] font-light tracking-[-0.015em] md:text-[56px]">
            {enquiry.heading}
          </h2>
          <p className="text-[17px] leading-relaxed text-white/80">{enquiry.intro}</p>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 rounded-[20px] bg-white p-5 text-ink"
          >
            <span className="grid size-[52px] place-items-center rounded-full bg-whatsapp">
              <MessageCircle size={26} />
            </span>
            <span>
              <span className="block text-lg font-bold">Chat on WhatsApp</span>
              <span className="block text-[15px] text-ink/65">Quickest for short questions</span>
            </span>
          </a>
          <div className="space-y-1.5 text-[15px] font-medium text-butter">
            <p>Check-in after {site.checkIn}</p>
            <p>Check-out before {site.checkOut}</p>
          </div>
        </div>
        <EnquiryForm />
      </div>
    </section>
  );
}
