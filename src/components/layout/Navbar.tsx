"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { navItems, site } from "@/config/site";

/**
 * Desktop: floating white pill nav over the hero (Figma 16:7).
 * Mobile: logo + menu button, opens the full-screen menu (Figma "open menu" frame).
 * TODO: build the mobile menu to match the Figma open-menu frame.
 */
export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-6 z-40 flex justify-center px-5 md:top-12">
      <nav className="flex w-full max-w-[921px] items-center justify-between gap-9 rounded-full bg-white/95 py-2 pr-2 pl-7 shadow-sm backdrop-blur">
        <a href="#top" className="font-display text-xl font-semibold whitespace-nowrap">
          {site.name}
        </a>

        <ul className="hidden gap-7 text-[15px] font-medium lg:flex">
          {navItems.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} className="hover:text-olive">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#enquire"
          className="hidden rounded-full bg-ink px-6 py-[13px] text-[15px] font-semibold text-white lg:inline-flex"
        >
          Enquire
        </a>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="grid size-11 place-items-center rounded-full bg-ink text-white lg:hidden"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="fixed inset-x-5 top-24 rounded-[28px] bg-white p-8 shadow-xl lg:hidden"
          >
            <ul className="flex flex-col gap-5 font-display text-3xl">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} onClick={() => setOpen(false)}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
