import { z } from "zod";

// Control characters have no place in a name or subject line (blocks header injection tricks)
const oneLine = (label: string, max: number) =>
  z
    .string()
    .trim()
    .min(2, `Please enter your ${label}.`)
    .max(max, `Please keep this under ${max} characters.`)
    .regex(/^[^\p{Cc}]*$/u, "Please remove line breaks or special characters.");

/** Strict: any field that is not listed here is rejected. */
export const contactSchema = z.strictObject({
  name: oneLine("full name", 100),
  email: z.string().trim().max(200).pipe(z.email("Please enter a valid email address.")),
  phone: z
    .string()
    .trim()
    .regex(/^(\+?[0-9 ()-]{7,20})?$/, "Please enter a valid phone number, or leave it empty.")
    .default(""),
  subject: oneLine("subject", 150),
  message: z
    .string()
    .trim()
    .min(10, "Please write a little more, at least 10 characters.")
    .max(4000, "Please keep your message under 4000 characters."),
  /** Hidden field. People leave it empty, bots tend to fill it. */
  website: z.string().max(200).default(""),
});

export type ContactMessage = z.infer<typeof contactSchema>;
