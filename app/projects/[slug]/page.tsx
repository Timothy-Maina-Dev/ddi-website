import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EventDetail } from "@/components/sections/EventDetail";
import { ContactInvite } from "@/components/sections/ContactInvite";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { TextSlot } from "@/components/ui/TextSlot";
import { events } from "@/content/events";
import { projects } from "@/content/projects";

type Props = { params: Promise<{ slug: string }> };

const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const event = events.find((e) => e.slug === slug);
  if (event) return { title: event.title, description: `${event.kind}: ${event.subtitle} ${event.when}.` };
  const { title, summary } = await find(params);
  return { title, description: summary };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const event = events.find((e) => e.slug === slug);
  if (event) return <EventDetail event={event} />;

  const p = await find(params);
  const lists = [
    { title: "Objectives", items: p.objectives, need: "three to five objectives" },
    { title: "Activities", items: p.activities, need: "what happens in this project" },
    { title: "Outcomes", items: p.outcomes, need: "results so far, with real numbers where you have them" },
    { title: "Updates", items: p.updates?.map((u) => `${u.date}: ${u.text}`), need: "recent news from this project, with dates" },
  ];

  return (
    <>
      <article className="wrap py-12 md:py-20">
        <Link href="/projects" className="text-link">
          All projects
        </Link>
        <h1 className="h1 mt-8 max-w-4xl">{p.title}</h1>
        <p className="lead mt-5">{p.summary}</p>
        <ImageSlot id={`project-${p.slug}`} priority className="mt-10 aspect-[4/3] sm:aspect-[2/1]" />

        <section className="mt-14 max-w-3xl">
          <h2 className="h2">About this project</h2>
          <TextSlot className="mt-5" need="full description, 100 to 200 words, with location and dates">
            {p.description}
          </TextSlot>
        </section>

        <div className="mt-14 grid gap-x-12 gap-y-10 md:grid-cols-2">
          {lists.map((l) => (
            <section key={l.title}>
              <h2 className="h3">{l.title}</h2>
              <TextSlot className="mt-3" need={l.need}>
                {l.items && (
                  <ul className="list-disc space-y-1 pl-5">
                    {l.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </TextSlot>
            </section>
          ))}
        </div>

        <section className="mt-16">
          <h2 className="h2">Photographs</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[1, 2, 3, 4].map((n) => (
              <ImageSlot key={n} id={`project-${p.slug}-${n}`} sizes="(min-width: 640px) 50vw, 100vw" />
            ))}
          </div>
        </section>
      </article>
      <ContactInvite />
    </>
  );
}
