import type { Metadata } from "next";
import { ContactInvite } from "@/components/sections/ContactInvite";
import { PageHeader } from "@/components/sections/PageHeader";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { TextSlot } from "@/components/ui/TextSlot";

export const metadata: Metadata = {
  title: "Get Involved",
  description: "Participate, volunteer, collaborate or join activities with Deep Democracy Institute Kenya.",
};

const ways = [
  { id: "participate", title: "Participate", text: "Take part in a dialogue, workshop or seminar.", need: "which sessions are open and how to sign up" },
  { id: "volunteer", title: "Volunteer", text: "Give your time and skills to the institute's work.", need: "volunteer roles and time needed" },
  { id: "collaborate", title: "Collaborate", text: "Plan a project or programme with us.", need: "the kinds of collaboration you want" },
  { id: "join", title: "Join an activity", text: "Come along to a community or outdoor activity.", need: "regular activities, places and dates" },
];

export default function GetInvolved() {
  return (
    <>
      <PageHeader title="Get involved" intro="Take part, volunteer, collaborate or join an activity." image="involved-hero" />
      <section className="section wrap">
        <h2 className="sr-only">Ways to take part</h2>
        <ul className="space-y-14">
          {ways.map((w) => (
            <li key={w.id} className="grid items-center gap-6 md:grid-cols-[1fr_1.6fr] md:gap-12">
              <ImageSlot id={`involved-${w.id}`} sizes="(min-width: 768px) 38vw, 100vw" />
              <div>
                <h3 className="h2">{w.title}</h3>
                <p className="mt-3 text-lg">{w.text}</p>
                <TextSlot className="mt-5" need={w.need} />
              </div>
            </li>
          ))}
        </ul>
      </section>
      <ContactInvite title="Ready to take part?" text="Tell us what interests you and we will help you find the right way in." />
    </>
  );
}
