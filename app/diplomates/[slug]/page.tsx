import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { TextSlot } from "@/components/ui/TextSlot";
import { diplomates } from "@/content/people";

type Props = { params: Promise<{ slug: string }> };

const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return diplomates.find((p) => p.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { name } = await find(params);
  return { title: name, description: `${name}, diplomate of Deep Democracy Institute Kenya.` };
}

export default async function Diplomate({ params }: Props) {
  const person = await find(params);
  const next = diplomates[(diplomates.indexOf(person) + 1) % diplomates.length]!;

  const sections = [
    { title: "Biography", text: person.bio, need: "a short biography, 60 to 100 words" },
    { title: "Professional background", text: person.background, need: "current work, past roles and training" },
    { title: "Interests and expertise", text: person.interests, need: "three to five areas of interest or expertise" },
    { title: "Deep Democracy work", text: person.involvement, need: "involvement in Deep Democracy work, and diploma year" },
  ];

  return (
    <article className="wrap py-12 md:py-20">
      <Link href="/diplomates" className="text-link">
        All diplomates
      </Link>
      <div className="mt-8 grid items-start gap-10 md:grid-cols-[1fr_1.4fr] lg:gap-20">
        <ImageSlot id={`person-${person.slug}`} priority sizes="(min-width: 768px) 40vw, 100vw" />
        <div>
          <h1 className="h1">{person.name}</h1>
          <p className="mt-3 text-lg text-muted">
            Diplomate
            {person.role && (
              <>
                {". On the board: "}
                <Link href={`/board#${person.slug}`} className="text-link">
                  {person.role}
                </Link>
              </>
            )}
          </p>
          {sections.map((s) => (
            <section key={s.title} className="mt-9">
              <h2 className="h3">{s.title}</h2>
              <TextSlot className="mt-3" need={s.need}>
                {s.text}
              </TextSlot>
            </section>
          ))}
        </div>
      </div>
      <p className="mt-16 border-t border-green/20 pt-6">
        Next profile:{" "}
        <Link href={`/diplomates/${next.slug}`} className="text-link">
          {next.name}
        </Link>
      </p>
    </article>
  );
}
