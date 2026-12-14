import type { Metadata } from "next";
import { ContactInvite } from "@/components/sections/ContactInvite";
import { PageHeader } from "@/components/sections/PageHeader";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { TextSlot } from "@/components/ui/TextSlot";

export const metadata: Metadata = {
  title: "Resources",
  description: "Articles, publications, learning materials and useful links on Deep Democracy.",
};

const sections = [
  { title: "Articles", need: "titles, authors and text or links" },
  { title: "Learning materials", need: "guides, worksheets or slides as PDF files" },
  { title: "Useful links", need: "name and web address of each recommended site" },
];

export default function Resources() {
  return (
    <>
      <PageHeader
        title="Resources"
        intro="Articles, publications, learning materials and useful links for anyone exploring Deep Democracy."
        image="resources-hero"
        side
      />
      <section className="section bg-paper">
        <div className="wrap">
          <h2 className="h2">Publications</h2>
          <ul className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
            {[1, 2, 3, 4].map((n) => (
              <li key={n}>
                <ImageSlot id={`resource-${n}`} sizes="(min-width: 1024px) 25vw, 50vw" />
                <TextSlot className="mt-4" need="title, year and PDF" />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <div className="section wrap grid gap-10 md:grid-cols-3">
        {sections.map((s) => (
          <section key={s.title}>
            <h2 className="h3">{s.title}</h2>
            <TextSlot className="mt-4" need={s.need} />
          </section>
        ))}
      </div>
      <ContactInvite title="Looking for something specific?" text="Ask us, and we will point you to the right material." />
    </>
  );
}
