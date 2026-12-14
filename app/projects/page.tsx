import type { Metadata } from "next";
import Link from "next/link";
import { ContactInvite } from "@/components/sections/ContactInvite";
import { EventCard } from "@/components/ui/EventCard";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { events } from "@/content/events";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Our Projects",
  description: "Community dialogue, leadership development and youth empowerment projects, forums and classes by DDI Kenya.",
};

export default function Projects() {
  const [first, ...rest] = projects;
  return (
    <>
      <section className="wrap pt-12 md:pt-20">
        <h1 className="h1">Our projects</h1>
        <p className="lead mt-5">Practical work with communities, leaders and young people.</p>
        {first && (
          <Link href={`/projects/${first.slug}`} className="group mt-10 block">
            <ImageSlot id={`project-${first.slug}`} priority className="aspect-[4/3] sm:aspect-[2/1]" />
            <h2 className="h2 mt-6 decoration-gold decoration-2 underline-offset-8 group-hover:underline">{first.title}</h2>
            <p className="mt-3 max-w-[60ch] text-lg">{first.summary}</p>
          </Link>
        )}
      </section>
      <section className="section wrap">
        <ul className="grid gap-x-6 gap-y-12 md:grid-cols-2">
          {rest.map((p) => (
            <li key={p.slug}>
              <Link href={`/projects/${p.slug}`} className="group block">
                <ImageSlot id={`project-${p.slug}`} sizes="(min-width: 768px) 50vw, 100vw" className="aspect-[4/3]" />
                <h2 className="h3 mt-5 decoration-gold decoration-2 underline-offset-4 group-hover:underline">{p.title}</h2>
                <p className="mt-2">{p.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section className="section bg-paper">
        <div className="wrap">
          <h2 className="h2">Forums and classes</h2>
          <ul className="mt-10 grid gap-x-10 gap-y-12 lg:grid-cols-2">
            {events.map((e) => (
              <li key={e.slug}>
                <EventCard event={e} />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <ContactInvite title="Have a project in mind?" text="Tell us about your community or organisation and what you would like to work on." />
    </>
  );
}
