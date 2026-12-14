import type { Metadata } from "next";
import Link from "next/link";
import { ContactInvite } from "@/components/sections/ContactInvite";
import { PageHeader } from "@/components/sections/PageHeader";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { TextSlot } from "@/components/ui/TextSlot";
import { board } from "@/content/people";

export const metadata: Metadata = {
  title: "Board of Directors",
  description: "The leadership of Deep Democracy Institute Kenya and the role each board member plays.",
};

export default function Board() {
  return (
    <>
      <PageHeader title="Board of directors" intro="The people who lead the institute, and the role each of them plays." image="board-hero" />
      <section className="section wrap">
        <h2 className="sr-only">Board members</h2>
        <ul className="grid gap-x-10 gap-y-14 lg:grid-cols-2">
          {board.map((p) => (
            <li key={p.slug} id={p.slug} className="grid items-start gap-5 sm:grid-cols-[2fr_3fr] sm:gap-7">
              <ImageSlot id={`person-${p.slug}`} sizes="(min-width: 1024px) 20vw, (min-width: 640px) 40vw, 100vw" />
              <div>
                <h3 className="h3">{p.name}</h3>
                <p className="mt-1 font-semibold text-blue">{p.role}</p>
                <TextSlot className="mt-4" need="short biography">
                  {p.bio}
                </TextSlot>
                <TextSlot className="mt-3" need="description of responsibilities">
                  {p.responsibilities}
                </TextSlot>
                {p.diplomate && (
                  <Link href={`/diplomates/${p.slug}`} className="text-link mt-4 inline-block">
                    Diplomate profile
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>
      <ContactInvite />
    </>
  );
}
