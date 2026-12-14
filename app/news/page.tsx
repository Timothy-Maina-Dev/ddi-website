import type { Metadata } from "next";
import { ContactInvite } from "@/components/sections/ContactInvite";
import { EventCard } from "@/components/ui/EventCard";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { TextSlot } from "@/components/ui/TextSlot";
import { events, isPast } from "@/content/events";

export const metadata: Metadata = {
  title: "News & Events",
  description: "Announcements, workshops, seminars and activities from Deep Democracy Institute Kenya.",
};

export default function News() {
  const upcoming = events.filter((e) => !isPast(e));
  const past = events.filter((e) => isPast(e));
  return (
    <>
      <section className="wrap pt-12 md:pt-20">
        <h1 className="h1">News and events</h1>
        <p className="lead mt-5">Announcements, workshops, seminars and activities.</p>
        <article className="mt-10 grid items-center gap-8 lg:grid-cols-[1.7fr_1fr]">
          <ImageSlot id="news-feature" priority sizes="(min-width: 1024px) 60vw, 100vw" />
          <div>
            <h2 className="h3">Lead story</h2>
            <TextSlot className="mt-4" need="headline, date, summary and full text" />
          </div>
        </article>
      </section>

      <section className="section wrap">
        <h2 className="h2">Upcoming events</h2>
        <ul className="mt-8 grid gap-8 lg:grid-cols-2">
          {upcoming.map((e) => (
            <li key={e.slug}>
              <EventCard event={e} />
            </li>
          ))}
          {upcoming.length === 0 &&
            [1, 2].map((n) => (
              <li key={n} className="grid items-center gap-6 sm:grid-cols-2">
                <ImageSlot id={`event-${n}`} sizes="(min-width: 1024px) 25vw, 50vw" />
                <TextSlot need="event name, date and time, venue, cost and how to register" />
              </li>
            ))}
        </ul>

        {past.length > 0 && (
          <>
            <h2 className="h2 mt-20">Past events</h2>
            <ul className="mt-8 grid gap-x-10 gap-y-12 lg:grid-cols-2">
              {past.map((e) => (
                <li key={e.slug}>
                  <EventCard event={e} />
                </li>
              ))}
            </ul>
          </>
        )}
      </section>

      <section className="section bg-paper">
        <div className="wrap">
          <h2 className="h2">Latest news</h2>
          <ul className="mt-8 grid gap-8 md:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <li key={n}>
                <ImageSlot id={`news-${n}`} sizes="(min-width: 768px) 33vw, 100vw" />
                <TextSlot className="mt-4" need="headline, date and text" />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <ContactInvite />
    </>
  );
}
