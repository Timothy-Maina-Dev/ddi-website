import type { Metadata } from "next";
import { ContactInvite } from "@/components/sections/ContactInvite";
import { PageHeader } from "@/components/sections/PageHeader";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { TextSlot } from "@/components/ui/TextSlot";
import { services } from "@/content/services";

export const metadata: Metadata = {
  title: "Services",
  description: "Process work facilitation, conflict transformation, training, community dialogue, organisational development and retreats.",
};

export default function Services() {
  return (
    <>
      <PageHeader
        title="Services we offer"
        intro="Support for individuals, communities and organisations, from facilitation and training to outdoor retreats."
        image="services-hero"
      />
      <section className="section wrap">
        <h2 className="sr-only">Our services</h2>
        <ul className="grid gap-x-10 gap-y-16 md:grid-cols-2">
          {services.map((s) => (
            <li key={s.slug} id={s.slug}>
              <ImageSlot id={`service-${s.slug}`} sizes="(min-width: 768px) 50vw, 100vw" />
              <h3 className="h3 mt-6">{s.title}</h3>
              <p className="mt-2 text-lg">{s.summary}</p>
              <TextSlot className="mt-4" need="who it is for, how it runs and how long it takes" />
            </li>
          ))}
        </ul>
      </section>
      <ContactInvite title="Not sure which service fits?" text="Describe your situation and we will suggest a way to start." />
    </>
  );
}
