import type { Metadata } from "next";
import { ContactForm } from "@/components/sections/ContactForm";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { TextSlot } from "@/components/ui/TextSlot";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Deep Democracy Institute Kenya.",
};

export default function Contact() {
  const { email, phone, address, socials } = site.contact;
  return (
    <section className="wrap relative overflow-hidden py-12 md:py-20">
      <h1 className="h1">Contact us</h1>
      <p className="lead mt-5">Write to us with a question, an invitation or an idea for working together.</p>

      <div className="mt-12 grid items-start gap-14 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
        <div>
          <h2 className="h2 mb-6">Send a message</h2>
          <ContactForm />
        </div>
        <div>
          <ImageSlot id="contact-photo" sizes="(min-width: 1024px) 35vw, 100vw" className="aspect-[4/3]" />
          <h2 className="h3 mt-8">Email</h2>
          <TextSlot className="mt-2" need="official email address">
            {email && (
              <a href={`mailto:${email}`} className="text-link">
                {email}
              </a>
            )}
          </TextSlot>
          <h2 className="h3 mt-6">Telephone</h2>
          <TextSlot className="mt-2" need="telephone number, and whether it is on WhatsApp">
            {phone && (
              <a href={`tel:${phone.replace(/\s/g, "")}`} className="text-link">
                {phone}
              </a>
            )}
          </TextSlot>
          <h2 className="h3 mt-6">Office</h2>
          <TextSlot className="mt-2" need="physical address and opening hours, if there is a public office">
            {address}
          </TextSlot>
          <h2 className="h3 mt-6">Social media</h2>
          <TextSlot className="mt-2" need="links to your active accounts">
            {socials.length > 0 && (
              <ul className="flex flex-wrap gap-x-6 gap-y-2">
                {socials.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-link">
                      {s.name}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </TextSlot>
        </div>
      </div>

      <h2 className="h2 mt-20">Find us</h2>
      <ImageSlot id="contact-map" className="mt-6 aspect-[4/3] sm:aspect-[5/2]" />
    </section>
  );
}
