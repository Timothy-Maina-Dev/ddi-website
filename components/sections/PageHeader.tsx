import { ImageSlot } from "@/components/ui/ImageSlot";

/** Opening block for inner pages: wide photo below by default, or beside the text with `side`. */
export function PageHeader({ title, intro, image, side }: { title: string; intro: string; image?: string; side?: boolean }) {
  const text = (
    <div>
      <h1 className="h1">{title}</h1>
      <p className="lead mt-5">{intro}</p>
    </div>
  );

  if (image && side) {
    return (
      <section className="wrap grid items-center gap-10 py-12 md:grid-cols-[1.2fr_1fr] md:py-20 lg:gap-20">
        {text}
        <ImageSlot id={image} priority sizes="(min-width: 768px) 45vw, 100vw" className="aspect-[4/3] md:aspect-[5/4]" />
      </section>
    );
  }

  return (
    <section className="wrap pt-12 md:pt-20">
      {text}
      {image && <ImageSlot id={image} priority className="mt-10 aspect-[4/3] sm:aspect-[2/1] lg:aspect-[12/5]" />}
    </section>
  );
}
