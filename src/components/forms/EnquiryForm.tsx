"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CalendarDays, ChevronDown, LoaderCircle } from "lucide-react";
import clsx from "clsx";
import { enquiry } from "@/content/copy";
import { site, whatsappLink } from "@/config/site";

type Status = "idle" | "sending" | "sent" | "error";
type Errors = Partial<Record<"name" | "phone" | "email" | "check_out", string>>;

/**
 * Sends to Web3Forms, which emails the owner's domain inbox.
 * Set NEXT_PUBLIC_WEB3FORMS_KEY in .env.local (free key at https://web3forms.com,
 * registered with the owner's domain email). Web3Forms access keys are meant to be public.
 *
 * Figma 16:535: the button shows a spinner, then the form is replaced by a thank-you.
 * Errors appear under the field that needs fixing.
 */
export function EnquiryForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const id = useId();

  function validate(data: FormData): Errors {
    const e: Errors = {};
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").replace(/[^\d+]/g, "");
    const email = String(data.get("email") ?? "").trim();
    const checkIn = String(data.get("check_in") ?? "");
    const checkOut = String(data.get("check_out") ?? "");
    if (!name) e.name = "Enter your name.";
    if (phone.replace("+", "").length < 10) e.phone = "Enter a phone number with at least 10 digits.";
    if (email && !/^\S+@\S+\.\S+$/.test(email)) e.email = "Enter an email like you@example.com, or leave it empty.";
    if (checkIn && checkOut && checkOut <= checkIn) e.check_out = "Check-out must be after check-in.";
    return e;
  }

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const data = new FormData(form);
    const found = validate(data);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      (form.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
    if (!accessKey) {
      console.warn("NEXT_PUBLIC_WEB3FORMS_KEY is not set; see .env.example");
      setStatus("error");
      return;
    }

    setStatus("sending");
    data.append("access_key", accessKey);
    data.append("subject", `New enquiry for ${site.name}`);
    data.append("from_name", site.name);
    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      const json = await res.json();
      setStatus(json.success ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  // Inputs keep 16px text so phones do not zoom in on focus.
  const field = (name: keyof Errors | string, tall = false) =>
    clsx(
      tall ? "min-h-28 py-3.5" : "h-12 md:h-[54px]",
      "w-full rounded-field border bg-white px-4 text-base md:px-5 text-leaf outline-none transition-colors placeholder:text-leaf/40 focus:border-leaf focus:ring-1 focus:ring-leaf",
      errors[name as keyof Errors] ? "border-bougainvillea" : "border-transparent",
    );

  return (
    <div className="on-light rounded-tile bg-wash p-4 text-leaf md:p-8 lg:p-9" aria-live="polite">
      <AnimatePresence mode="wait" initial={false}>
        {status === "sent" ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex min-h-[360px] flex-col items-center justify-center gap-3 text-center"
          >
            <p className="max-w-[380px] font-display text-[30px] leading-[1.2] font-light md:text-[36px]">{enquiry.sent}</p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            exit={{ opacity: 0 }}
            onSubmit={onSubmit}
            noValidate
            className="grid gap-4 md:grid-cols-2 md:gap-[18px]"
          >
            {/* Honeypot spam trap for Web3Forms */}
            <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

            <Field id={`${id}-name`} label="Full name" error={errors.name} className="max-md:col-span-2">
              <input id={`${id}-name`} name="name" aria-required="true" autoComplete="name" placeholder="Riya Sharma" className={field("name")} {...errProps(`${id}-name`, errors.name)} />
            </Field>
            <Field id={`${id}-phone`} label="Phone" error={errors.phone} className="max-md:col-span-2">
              <input id={`${id}-phone`} name="phone" aria-required="true" type="tel" autoComplete="tel" inputMode="tel" placeholder="+91 98765 43210" className={field("phone")} {...errProps(`${id}-phone`, errors.phone)} />
            </Field>
            <Field id={`${id}-email`} label="Email" error={errors.email} className="max-md:col-span-2">
              <input id={`${id}-email`} name="email" type="email" autoComplete="email" placeholder="you@example.com" className={field("email")} {...errProps(`${id}-email`, errors.email)} />
            </Field>
            <Field id={`${id}-guests`} label="Guests" className="max-md:col-span-2">
              <div className="relative">
                <select id={`${id}-guests`} name="guests" defaultValue="" className={clsx(field("guests"), "appearance-none pr-12 invalid:text-leaf/40")}>
                  <option value="">Up to {site.maxGuests}</option>
                  {Array.from({ length: site.maxGuests }, (_, i) => i + 1).map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? "guest" : "guests"}
                    </option>
                  ))}
                </select>
                <ChevronDown size={18} className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-leaf/60 md:right-5" aria-hidden />
              </div>
            </Field>
            <div className="col-span-2 grid gap-4 sm:grid-cols-2 sm:gap-3 md:gap-[18px]">
              <Field id={`${id}-in`} label="Check-in">
                <DateInput id={`${id}-in`} name="check_in" className={field("check_in")} />
              </Field>
              <Field id={`${id}-out`} label="Check-out" error={errors.check_out}>
                <DateInput id={`${id}-out`} name="check_out" className={field("check_out")} {...errProps(`${id}-out`, errors.check_out)} />
              </Field>
            </div>
            <Field id={`${id}-msg`} label="Message" className="col-span-2">
              <textarea
                id={`${id}-msg`}
                name="message"
                rows={4}
                placeholder="The occasion, questions, anything we should know"
                className={clsx(field("message", true), "resize-none")}
              />
            </Field>

            <button
              type="submit"
              disabled={status === "sending"}
              className="col-span-2 flex h-14 items-center justify-center gap-2.5 rounded-button bg-leaf text-base font-bold md:h-[60px] md:text-[17px] text-white transition-colors hover:bg-olive disabled:cursor-wait"
            >
              {status === "sending" ? (
                <>
                  <LoaderCircle size={20} className="animate-spin" aria-hidden /> Sending enquiry
                </>
              ) : (
                "Send enquiry"
              )}
            </button>
            {status === "error" && (
              <p className="col-span-2 text-[15px] font-medium text-bougainvillea" role="alert">
                The enquiry did not send. Try again, or{" "}
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                  message us on WhatsApp
                </a>
                .
              </p>
            )}
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function errProps(fieldId: string, error?: string) {
  return error ? { "aria-invalid": true, "aria-describedby": `${fieldId}-error` } : {};
}

function Field({
  id,
  label,
  error,
  className,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const errorId = `${id}-error`;
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-[13px] font-semibold md:mb-2">
        {label}
      </label>
      {children}
      {error && (
        <p id={errorId} className="mt-1.5 text-[13px] font-medium text-bougainvillea">
          {error}
        </p>
      )}
    </div>
  );
}

function DateInput({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="relative">
      <input type="date" {...props} className={clsx(className, "pr-10 md:pr-12 [&::-webkit-calendar-picker-indicator]:opacity-0")} />
      <CalendarDays size={18} className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-leaf/60 md:right-5" aria-hidden />
    </div>
  );
}
