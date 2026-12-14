import { NextResponse, type NextRequest } from "next/server";
import { contactSchema } from "@/lib/contact-schema";
import { createRateLimiter } from "@/lib/rate-limit";
import { emailConfigured, sendContactEmail } from "@/services/email";

const MAX_BYTES = 20_000;
const TEN_MINUTES = 10 * 60 * 1000;

const perVisitor = createRateLimiter({ limit: 8, windowMs: TEN_MINUTES });
// Ceiling across all visitors, in case someone rotates addresses to flood the inbox
const overall = createRateLimiter({ limit: 100, windowMs: TEN_MINUTES });

const fail = (status: number, error: string, fields?: Record<string, string>) =>
  NextResponse.json({ ok: false, error, fields }, { status });

function sameOrigin(req: NextRequest) {
  try {
    return new URL(req.headers.get("origin") ?? "").host === req.headers.get("host");
  } catch {
    return false;
  }
}

export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) return fail(403, "This request was not allowed.");
  if (!req.headers.get("content-type")?.startsWith("application/json")) return fail(415, "Unsupported format.");
  if (Number(req.headers.get("content-length") ?? 0) > MAX_BYTES) return fail(413, "Your message is too long.");

  const ip = req.headers.get("x-real-ip") ?? req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (!perVisitor(ip) || !overall("all")) {
    return fail(429, "Too many messages in a short time. Please try again in a few minutes.");
  }

  let body: unknown;
  try {
    const text = await req.text();
    if (text.length > MAX_BYTES) return fail(413, "Your message is too long.");
    body = JSON.parse(text);
  } catch {
    return fail(400, "Your message could not be read.");
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === "string") fields[key] ??= issue.message;
    }
    return fail(400, "Please check the highlighted fields.", fields);
  }

  // A filled honeypot gets a normal-looking answer so the bot learns nothing
  if (parsed.data.website) return NextResponse.json({ ok: true });

  if (!emailConfigured()) {
    return fail(503, "The contact form is not switched on yet, so your message was not sent.");
  }

  try {
    await sendContactEmail(parsed.data);
  } catch (err) {
    console.error("[contact] delivery failed:", err instanceof Error ? err.message : "unknown error");
    return fail(502, "Your message could not be sent. Please try again later.");
  }
  return NextResponse.json({ ok: true });
}
