import Link from "next/link";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { isPast, type SiteEvent } from "@/content/events";
import { ContactInvite } from "./ContactInvite";

export function EventDetail({ event: e }: { event: SiteEvent }) {
  const facts = [
    { label: "Date", value: e.when },
    { label: "Time", value: e.time },
    { label: "Where", value: e.venue },
    { label: "Cost and entry", value: [e.cost, e.registration].filter(Boolean).join(". ") },
    { label: "Hosted by", value: e.host },
    {
      label: "Facilitated by",
      value: e.facilitators && (
        <ul>
          {e.facilitators.map((f) => (
            <li key={f.name}>
              {f.boardSlug ? (
                <Link href={`/board#${f.boardSlug}`} className="text-link">
                  {f.name}
                </Link>
              ) : (
                f.name
              )}
            </li>
          ))}
        </ul>
      ),
    },
  ].filter((f) => f.value);

  return (
    <>
      <article className="wrap py-12 md:py-20">
        <Link href="/projects" className="text-link">
          All projects
        </Link>
        <div className="mt-8 grid items-start gap-10 md:grid-cols-[1fr_1.3fr] lg:gap-20">
          <ImageSlot id={`event-${e.slug}`} priority sizes="(min-width: 768px) 42vw, 100vw" />
          <div>
            <h1 className="h1">{e.title}</h1>
            <p className="lead mt-4">{e.subtitle}</p>
            {isPast(e) && <p className="mt-4 font-semibold text-blue">This event has taken place.</p>}
            {e.description.map((d) => (
              <p key={d} className="mt-4 text-lg">
                {d}
              </p>
            ))}
            <dl className="mt-8 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {facts.map((f) => (
                <div key={f.label}>
                  <dt className="font-semibold text-green">{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <section className="mt-16">
          <h2 className="h2">Photographs</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[1, 2].map((n) => (
              <ImageSlot key={n} id={`event-${e.slug}-${n}`} sizes="(min-width: 640px) 50vw, 100vw" />
            ))}
          </div>
        </section>
      </article>
      <ContactInvite />
    </>
  );
}
