import { enquiry } from "@/content/copy";
import { site, whatsappLink } from "@/config/site";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { WhatsAppIcon } from "@/components/ui/icons";

/** 10 Enquiry (Figma 16:479). Olive card: intro, WhatsApp card and times on the left, form on the right. */
export function Enquiry() {
  return (
    <section id="enquire" className="px-3 pb-16 md:px-10 md:pb-32">
      <div className="on-dark mx-auto grid max-w-[1200px] gap-8 rounded-hero-sm bg-olive p-5 pt-8 text-white md:grid-cols-[420px_1fr] md:gap-14 md:rounded-hero md:p-14">
        <div className="flex flex-col gap-6 max-md:px-1">
          <h2 className="font-display text-[40px] leading-[1.06] font-light tracking-[-0.015em] md:text-[56px]">
            {enquiry.heading}
          </h2>
          <p className="text-base leading-[1.6] text-white/80 md:text-[17px]">{enquiry.intro}</p>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 rounded-card bg-white p-5 text-leaf transition-transform duration-200 hover:-translate-y-0.5"
          >
            <span className="grid size-[52px] shrink-0 place-items-center rounded-full bg-whatsapp text-leaf">
              <WhatsAppIcon size={26} />
            </span>
            <span>
              <span className="block text-lg font-bold">Chat on WhatsApp</span>
              <span className="block text-[15px] text-leaf/65">Quickest for short questions</span>
            </span>
          </a>
          <div className="space-y-1.5 text-[15px] font-medium text-haldi">
            <p>Check-in after {site.checkIn}</p>
            <p>Check-out before {site.checkOut}</p>
          </div>
        </div>
        <EnquiryForm />
      </div>
    </section>
  );
}
