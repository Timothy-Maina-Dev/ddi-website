import "server-only";
import { env } from "@/config/env";
import type { ContactMessage } from "@/lib/contact-schema";

export const emailConfigured = () => Boolean(env.resendApiKey && env.contactTo && env.contactFrom);

/** Sends a contact form message to the institute's inbox through Resend. Plain text only, so nothing can render as HTML. */
export async function sendContactEmail(m: ContactMessage) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.resendApiKey}`, "Content-Type": "application/json" },
    signal: AbortSignal.timeout(10_000),
    body: JSON.stringify({
      from: env.contactFrom,
      to: [env.contactTo],
      reply_to: m.email,
      subject: `Website enquiry: ${m.subject}`,
      text: `Name: ${m.name}\nEmail: ${m.email}\nPhone: ${m.phone || "not given"}\nSubject: ${m.subject}\n\n${m.message}`,
    }),
  });
  if (!res.ok) throw new Error(`Resend answered ${res.status}`);
}
