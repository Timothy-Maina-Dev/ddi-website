import type { Metadata } from "next";
import { ContactInvite } from "@/components/sections/ContactInvite";
import { PageHeader } from "@/components/sections/PageHeader";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { TextSlot } from "@/components/ui/TextSlot";

export const metadata: Metadata = {
  title: "Partnerships",
  description: "Organisations and institutions that work with Deep Democracy Institute Kenya.",
};

export default function Partnerships() {
  return (
    <>
      <PageHeader title="Partnerships" intro="The organisations and institutions we work with." image="partnerships-hero" />
      <section className="section wrap">
        <h2 className="h2">Our partners</h2>
        <TextSlot className="mt-5 max-w-3xl" need="partner names and one line on each partnership" />
        <ul className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <li key={n}>
              <ImageSlot id={`partner-${n}`} contain sizes="(min-width: 1024px) 25vw, 50vw" />
            </li>
          ))}
        </ul>
      </section>
      <ContactInvite title="Become a partner" text="If your organisation shares our commitment to dialogue and inclusion, we would like to hear from you." />
    </>
  );
}
