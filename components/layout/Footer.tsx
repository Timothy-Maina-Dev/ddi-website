import Image from "next/image";
import Link from "next/link";
import { footerNav, mainNav, site } from "@/config/site";

export function Footer() {
  const { email, phone, address, socials } = site.contact;
  return (
    <footer className="on-dark bg-green-deep text-cream">
      <div className="chevrons" aria-hidden />
      <div className="wrap grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1.5fr_1fr]">
        <div>
          <Image src="/brand/ddi-kenya-logo-reversed.png" alt={site.name} width={1048} height={248} sizes="280px" className="h-auto w-68" />
          <p className="mt-6 max-w-[42ch]">{site.description}</p>
        </div>

        <nav aria-label="Footer">
          <h2 className="text-lg font-semibold text-cream">Explore</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-6">
            {[...mainNav, ...footerNav].map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="inline-block py-1.5 decoration-gold decoration-2 underline-offset-4 hover:underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-lg font-semibold text-cream">Reach us</h2>
          <ul className="mt-4 space-y-3">
            <li>{email ? <a href={`mailto:${email}`}>{email}</a> : "Email address to be supplied"}</li>
            <li>{phone ? <a href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a> : "Phone number to be supplied"}</li>
            <li>{address ?? "Office address to be supplied"}</li>
            {socials.length > 0 ? (
              socials.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.name}
                  </a>
                </li>
              ))
            ) : (
              <li>Social media links to be supplied</li>
            )}
          </ul>
        </div>
      </div>
      <div className="wrap pb-8 text-base">
        <div className="flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-cream/20 pt-6">
          <p>
            &copy; {new Date().getFullYear()} {site.name}. {site.slogan}
          </p>
          <p>Built by Timothy Maina</p>
        </div>
      </div>
    </footer>
  );
}
