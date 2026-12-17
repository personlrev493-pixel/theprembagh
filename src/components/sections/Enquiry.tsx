import { enquiry } from "@/content/copy";
import { site, whatsappLink } from "@/config/site";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { WhatsAppIcon } from "@/components/ui/icons";

/** 10 Enquiry (Figma 16:479). Olive card: intro, WhatsApp card and times on the left, form on the right (stacked below lg). */
export function Enquiry() {
  return (
    <section id="enquire" className="px-3 pb-14 md:px-10 md:pb-20 lg:pb-32">
      <div className="on-dark mx-auto grid max-w-[1200px] gap-6 rounded-hero-sm bg-olive p-4 pt-7 text-white md:gap-8 md:rounded-hero md:p-10 lg:grid-cols-[420px_1fr] lg:gap-14 lg:p-14">
        <div className="flex flex-col gap-5 max-md:px-1 md:gap-6">
          <h2 className="font-display text-[30px] leading-[1.08] font-light tracking-[-0.015em] md:text-[44px] lg:text-[56px]">
            {enquiry.heading}
          </h2>
          <p className="max-w-[560px] text-[15px] leading-[1.6] text-white/80 md:text-base lg:text-[17px]">{enquiry.intro}</p>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3.5 rounded-card bg-white p-4 text-leaf transition-transform duration-200 hover:-translate-y-0.5 md:max-w-[420px] md:gap-4 md:p-5"
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-whatsapp text-leaf md:size-[52px]">
              <WhatsAppIcon size={24} />
            </span>
            <span>
              <span className="block text-base font-bold md:text-lg">Chat on WhatsApp</span>
              <span className="block text-[14px] text-leaf/65 md:text-[15px]">Quickest for short questions</span>
            </span>
          </a>
          <div className="space-y-1.5 text-[14px] font-medium text-haldi md:text-[15px]">
            <p>Check-in after {site.checkIn}</p>
            <p>Check-out before {site.checkOut}</p>
          </div>
        </div>
        <EnquiryForm />
      </div>
    </section>
  );
}
