"use client";

import { useState } from "react";
import { site } from "@/config/site";

type Status = "idle" | "sending" | "sent" | "error";

/**
 * Sends to Web3Forms, which emails the owner's domain inbox.
 * Set NEXT_PUBLIC_WEB3FORMS_KEY in .env.local (get a free key at https://web3forms.com
 * using the owner's domain email). Web3Forms access keys are designed to be public.
 */
export function EnquiryForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
    if (!accessKey) {
      console.warn("NEXT_PUBLIC_WEB3FORMS_KEY is not set");
      setStatus("error");
      return;
    }
    setStatus("sending");
    const data = new FormData(e.currentTarget);
    data.append("access_key", accessKey);
    data.append("subject", `New enquiry for ${site.name}`);
    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      const json = await res.json();
      setStatus(json.success ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="grid place-items-center rounded-[24px] bg-white p-9 text-center text-ink">
        <p className="font-display text-3xl">Thank you! We will reply personally soon.</p>
      </div>
    );
  }

  const field = "w-full rounded-[14px] border border-ink/15 bg-white px-5 py-4 text-[16px] text-ink outline-none focus:border-ink";
  const label = "mb-2 block text-[14px] font-medium text-ink/80";
  const guestOptions = Array.from({ length: site.maxGuests }, (_, i) => i + 1);

  return (
    <form onSubmit={onSubmit} className="grid gap-[18px] rounded-[24px] bg-white p-6 text-ink sm:grid-cols-2 md:p-9">
      {/* Honeypot spam trap for Web3Forms */}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

      <label>
        <span className={label}>Full name</span>
        <input name="name" required placeholder="Riya Sharma" className={field} />
      </label>
      <label>
        <span className={label}>Phone</span>
        <input name="phone" type="tel" required placeholder="+91 98765 43210" className={field} />
      </label>
      <label>
        <span className={label}>Email</span>
        <input name="email" type="email" placeholder="you@example.com" className={field} />
      </label>
      <label>
        <span className={label}>Guests</span>
        <select name="guests" className={field} defaultValue="">
          <option value="" disabled>
            Up to {site.maxGuests}
          </option>
          {guestOptions.map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </label>
      <label>
        <span className={label}>Check-in</span>
        <input name="check_in" type="date" className={field} />
      </label>
      <label>
        <span className={label}>Check-out</span>
        <input name="check_out" type="date" className={field} />
      </label>
      <label className="sm:col-span-2">
        <span className={label}>Message</span>
        <textarea
          name="message"
          rows={4}
          placeholder="The occasion, questions, anything we should know"
          className={field}
        />
      </label>

      <button
        type="submit"
        disabled={status === "sending"}
        className="rounded-[14px] bg-ink py-[19px] text-[17px] font-bold text-white disabled:opacity-60 sm:col-span-2"
      >
        {status === "sending" ? "Sending…" : "Send enquiry"}
      </button>
      {status === "error" && (
        <p className="text-sm text-red-700 sm:col-span-2">
          Sorry, that did not send. Please try WhatsApp instead.
        </p>
      )}
    </form>
  );
}
