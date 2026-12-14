import type { Metadata } from "next";
import { ContactInvite } from "@/components/sections/ContactInvite";
import { PageHeader } from "@/components/sections/PageHeader";
import { PersonCard } from "@/components/ui/PersonCard";
import { diplomates } from "@/content/people";

export const metadata: Metadata = {
  title: "Our Diplomates",
  description: "Meet the people who have undertaken the Deep Democracy Institute Kenya diploma programme.",
};

export default function Diplomates() {
  return (
    <>
      <PageHeader title="Our diplomates" intro="Meet the people who have undertaken the institute's diploma programme." image="diplomates-hero" />
      <section className="section wrap">
        <h2 className="sr-only">Profiles</h2>
        <ul className="grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 lg:gap-x-8">
          {diplomates.map((p) => (
            <li key={p.slug}>
              <PersonCard person={p} note="View profile" />
            </li>
          ))}
        </ul>
      </section>
      <ContactInvite title="Interested in the diploma programme?" text="Get in touch and we will tell you how it works and how to take part." />
    </>
  );
}
