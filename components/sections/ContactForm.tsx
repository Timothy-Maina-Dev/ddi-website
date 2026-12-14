"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { submitContact, type ContactResult } from "@/services/api";

const inputs = [
  { name: "name", label: "Full name", type: "text", autoComplete: "name", required: true, maxLength: 100 },
  { name: "email", label: "Email address", type: "email", autoComplete: "email", required: true, maxLength: 200 },
  { name: "phone", label: "Phone number (optional)", type: "tel", autoComplete: "tel", required: false, maxLength: 20 },
  { name: "subject", label: "Subject of enquiry", type: "text", autoComplete: "off", required: true, maxLength: 150 },
];

export function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<ContactResult | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data: Record<string, string> = {};
    new FormData(e.currentTarget).forEach((value, key) => {
      if (typeof value === "string") data[key] = value;
    });
    setSending(true);
    setResult(null);
    const res = await submitContact(data);
    setSending(false);
    setResult(res);
    if (res.ok) form.current?.reset();
    const firstBad = Object.keys(res.fields ?? {})[0];
    if (firstBad) (form.current?.elements.namedItem(firstBad) as HTMLElement | null)?.focus();
  }

  const errorFor = (name: string) => {
    const message = result?.fields?.[name];
    return {
      props: { "aria-invalid": message ? true : undefined, "aria-describedby": message ? `${name}-error` : undefined },
      note: message && (
        <p id={`${name}-error`} className="mt-1.5 text-base text-danger">
          {message}
        </p>
      ),
    };
  };
  const messageError = errorFor("message");

  return (
    <form ref={form} onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      {inputs.map(({ label, ...input }) => {
        const error = errorFor(input.name);
        return (
          <div key={input.name}>
            <label htmlFor={input.name} className="mb-1.5 block font-semibold">
              {label}
            </label>
            <input id={input.name} className="field" {...input} {...error.props} />
            {error.note}
          </div>
        );
      })}

      <div className="sm:col-span-2">
        <label htmlFor="message" className="mb-1.5 block font-semibold">
          Message
        </label>
        <textarea id="message" name="message" rows={6} required minLength={10} maxLength={4000} className="field" {...messageError.props} />
        {messageError.note}
      </div>

      <div className="absolute -left-[9999px]" aria-hidden>
        <label htmlFor="website">Leave this empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="sm:col-span-2">
        <p className="text-base text-muted">
          We use these details only to answer you. See our{" "}
          <Link href="/privacy" className="text-link">
            privacy notice
          </Link>
          .
        </p>
        <button type="submit" disabled={sending} className="btn btn--green mt-5 disabled:opacity-70">
          {sending ? "Sending..." : "Send message"}
        </button>
        <p role="status" className={`mt-4 font-semibold ${result && !result.ok ? "text-danger" : "text-green"}`}>
          {result && (result.ok ? "Thank you. Your message has been sent." : result.error)}
        </p>
      </div>
    </form>
  );
}
