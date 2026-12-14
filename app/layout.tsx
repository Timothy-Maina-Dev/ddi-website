import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Hanken_Grotesk } from "next/font/google";
import { connection } from "next/server";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { env } from "@/config/env";
import { site } from "@/config/site";
import "./globals.css";

const heading = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-heading", display: "swap" });
const body = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export async function generateMetadata(): Promise<Metadata> {
  return {
    metadataBase: new URL(env.siteUrl),
    title: { default: `${site.shortName} | ${site.name}`, template: `%s | ${site.shortName}` },
    description: site.description,
    openGraph: { siteName: site.shortName, locale: "en_KE", type: "website" },
    twitter: { card: "summary_large_image" },
    robots: env.siteLive ? undefined : { index: false, follow: false },
  };
}

export const viewport: Viewport = { themeColor: "#F2EDE2" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Pages render per request so each one gets a fresh CSP nonce (see proxy.ts)
  await connection();

  return (
    <html lang="en-KE" className={`${heading.variable} ${body.variable}`} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-green focus:px-4 focus:py-2 focus:text-cream">
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
