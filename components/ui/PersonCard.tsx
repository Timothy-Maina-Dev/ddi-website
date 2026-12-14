import Link from "next/link";
import type { Person } from "@/content/people";
import { ImageSlot } from "./ImageSlot";

export function PersonCard({ person, note }: { person: Person; note?: string }) {
  return (
    <Link href={person.diplomate ? `/diplomates/${person.slug}` : `/board#${person.slug}`} className="group block">
      <ImageSlot id={`person-${person.slug}`} sizes="(min-width: 1024px) 25vw, 50vw" />
      <h3 className="mt-4 text-lg font-semibold decoration-gold decoration-2 underline-offset-4 group-hover:underline md:text-xl">
        {person.name}
      </h3>
      {note && <p className="text-base text-muted">{note}</p>}
    </Link>
  );
}
