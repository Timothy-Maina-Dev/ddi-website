import type { Metadata } from "next";
import { ContactInvite } from "@/components/sections/ContactInvite";
import { PageHeader } from "@/components/sections/PageHeader";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { TextSlot } from "@/components/ui/TextSlot";
import { site } from "@/config/site";
import { mission, values, vision } from "@/content/about";

export const metadata: Metadata = {
  title: "About Us",
  description: "Who Deep Democracy Institute Kenya is, why it exists, and the philosophy and values that guide its work.",
};

export default function About() {
  return (
    <>
      <PageHeader
        title="About us"
        intro="Who we are, why the institute exists, and the philosophy and values that guide our work."
        image="about-hero"
      />

      <section className="section wrap grid items-center gap-10 md:grid-cols-[1.3fr_1fr] lg:gap-20">
        <div>
          <h2 className="h2">Who we are</h2>
          <p className="mt-5">{site.description}</p>
          <p className="mt-4">
            We are more than a training institute. We promote a culture of dialogue, inclusion, participation and transformation in Kenyan
            society.
          </p>
          <TextSlot className="mt-6" need="one or two paragraphs on the team, where you work and who you work with" />
        </div>
        <ImageSlot id="about-who" sizes="(min-width: 768px) 40vw, 100vw" />
      </section>

      <section className="section bg-paper">
        <div className="wrap">
          <h2 className="h2">Our history and background</h2>
          <TextSlot className="mt-6 max-w-3xl" need="founding year, founders, how the institute began, key milestones and any affiliation" />
          <div className="mt-10 grid gap-5 sm:grid-cols-[1.6fr_1fr]">
            <ImageSlot id="about-history-1" sizes="(min-width: 640px) 60vw, 100vw" className="aspect-[4/3] sm:aspect-auto sm:h-[26rem]" />
            <ImageSlot id="about-history-2" sizes="(min-width: 640px) 40vw, 100vw" className="aspect-[4/3] sm:aspect-auto sm:h-[26rem]" />
          </div>
        </div>
      </section>

      <section className="section wrap">
        <div className="mx-auto max-w-4xl">
          <h2 className="h2">Our philosophy of Deep Democracy</h2>
          <p className="mt-5 text-lg">
            Every voice matters. Deep Democracy asks a group to make room for all of its perspectives and experiences, including the quiet and
            uncomfortable ones. When differences are heard rather than avoided, people can understand each other, build relationships and find
            new ways forward together.
          </p>
          <TextSlot className="mt-6" need="your own explanation of Deep Democracy, two to four paragraphs, to replace or extend this draft" />
          <ImageSlot id="about-philosophy" className="mt-10 aspect-[4/3] md:aspect-[2/1]" sizes="(min-width: 896px) 56rem, 100vw" />
        </div>
      </section>

      <section className="on-dark bg-green text-cream">
        <div className="wrap section grid gap-12 md:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="h2 text-cream">Our vision</h2>
            <p className="mt-5 text-lg md:text-xl">{vision}</p>
          </div>
          <div>
            <h2 className="h2 text-cream">Our mission</h2>
            <p className="mt-5 text-lg md:text-xl">{mission}</p>
          </div>
        </div>
      </section>

      <section className="section wrap">
        <h2 className="h2">Our core values</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.5fr]">
          <ImageSlot id="about-values-1" sizes="(min-width: 1024px) 28vw, 50vw" className="aspect-[4/3] sm:aspect-[4/5]" />
          <ImageSlot id="about-values-2" sizes="(min-width: 1024px) 28vw, 50vw" className="aspect-[4/3] sm:aspect-[4/5]" />
          <ul className="grid content-center gap-5 max-lg:mt-5 sm:max-lg:col-span-2 sm:max-lg:grid-cols-2 lg:pl-10">
            {values.map((v) => (
              <li key={v} className="border-l-4 border-gold pl-5 font-display text-xl font-semibold text-green md:text-2xl">
                {v}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactInvite />
    </>
  );
}
