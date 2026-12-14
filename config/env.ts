import "server-only";

/** The only place that reads process.env. Server side only: importing this from a client component fails the build. */
export const env = {
  siteUrl: process.env.SITE_URL || "http://localhost:3000",
  siteLive: process.env.SITE_LIVE === "true",
  resendApiKey: process.env.RESEND_API_KEY || "",
  contactTo: process.env.CONTACT_TO_EMAIL || "",
  contactFrom: process.env.CONTACT_FROM_EMAIL || "",
};
