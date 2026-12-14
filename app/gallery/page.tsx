import type { Metadata } from "next";
import { ContactInvite } from "@/components/sections/ContactInvite";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { TextSlot } from "@/components/ui/TextSlot";
import { imageSlots } from "@/content/images";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photographs and videos of Deep Democracy Institute Kenya activities.",
};

const photos = Object.keys(imageSlots).filter((id) => id.startsWith("gallery-"));

export default function Gallery() {
  return (
    <>
      <section className="wrap pt-12 md:pt-20">
        <h1 className="h1">Gallery</h1>
        <p className="lead mt-5">Photographs and videos of our activities.</p>
        <h2 className="sr-only">Photographs</h2>
        <ul className="mt-10 gap-4 sm:columns-2 lg:columns-3">
          {photos.map((id) => (
            <li key={id} className="mb-4 break-inside-avoid">
              <ImageSlot id={id} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
            </li>
          ))}
        </ul>
      </section>
      <section className="section wrap">
        <h2 className="h2">Videos</h2>
        <ul className="mt-8 grid gap-6 md:grid-cols-2">
          {[1, 2].map((n) => (
            <li key={n}>
              <ImageSlot id={`video-${n}`} sizes="(min-width: 768px) 50vw, 100vw" />
              <TextSlot className="mt-4" need="video title and YouTube or Vimeo link" />
            </li>
          ))}
        </ul>
      </section>
      <ContactInvite />
    </>
  );
}
