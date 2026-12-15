"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu } from "lucide-react";
import { navItems, site, whatsappLink } from "@/config/site";
import { buttonClasses } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/icons";

/**
 * Desktop (lg+): floating white pill nav (Figma 16:7), fixed so it stays reachable.
 * Phones/tablets: sticky 64px header with a Menu pill (17:3) that opens the
 * full-screen menu (17:414), sliding down from the header in 300ms.
 */
export function Navbar() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    // Make the page behind the menu unreachable while it is open
    document.querySelectorAll("main, footer").forEach((el) => el.toggleAttribute("inert", open));
    if (!open && wasOpen.current) menuButton.current?.focus();
    wasOpen.current = open;
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return setOpen(false);
      if (e.key !== "Tab" || !dialog.current) return;
      const items = dialog.current.querySelectorAll<HTMLElement>("a[href], button");
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      {/* Desktop pill */}
      <header className="fixed inset-x-0 top-12 z-40 hidden justify-center px-5 lg:flex">
        <nav
          aria-label="Main"
          className="flex items-center gap-9 rounded-full bg-white/95 py-2 pr-2 pl-7 shadow-[0_8px_30px_-12px] shadow-leaf/25 backdrop-blur"
        >
          <a href="#top" className="font-display text-xl font-semibold whitespace-nowrap">
            {site.name}
          </a>
          <ul className="flex items-center gap-7 text-[15px] font-medium">
            {navItems.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="inline-block rounded-sm py-3 transition-colors hover:text-olive">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#enquire" className={buttonClasses("leaf", "md", "min-h-[46px] px-6 py-3 text-[15px]")}>
            Enquire
          </a>
        </nav>
      </header>

      {/* Phone header */}
      <header className="sticky top-0 z-40 flex h-16 items-center justify-between bg-wash pr-3 pl-5 lg:hidden">
        <a href="#top" className="font-display text-xl font-semibold">
          {site.name}
        </a>
        <button
          ref={menuButton}
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="flex h-11 items-center gap-2 rounded-full bg-white pr-4 pl-3.5 text-[15px] font-semibold"
        >
          <Menu size={20} aria-hidden /> Menu
        </button>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={dialog}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="on-dark fixed inset-0 z-50 flex flex-col bg-leaf px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-white lg:hidden"
          >
            <div className="flex h-16 shrink-0 items-center justify-between">
              <a href="#top" onClick={() => setOpen(false)} className="font-display text-xl font-semibold">
                {site.name}
              </a>
              <button
                type="button"
                autoFocus
                onClick={() => setOpen(false)}
                className="h-11 rounded-full bg-white/12 px-4 text-[15px] font-semibold"
              >
                Close
              </button>
            </div>
            <nav aria-label="Main" className="mt-2 flex-1 overflow-y-auto">
              <ul>
                {navItems.map((item) => (
                  <li key={item.id} className="border-b border-white/14">
                    <a
                      href={`#${item.id}`}
                      onClick={() => setOpen(false)}
                      className="block py-3 font-display text-[34px] leading-tight font-light"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mt-6 flex flex-col gap-2">
              <a href="#enquire" onClick={() => setOpen(false)} className={buttonClasses("haldi", "lg", "w-full font-bold")}>
                Check your dates
              </a>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses("whatsapp", "lg", "w-full font-bold")}
              >
                <WhatsAppIcon size={20} /> WhatsApp us
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
