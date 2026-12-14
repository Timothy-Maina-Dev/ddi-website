import Link from "next/link";
import { ContactInvite } from "@/components/sections/ContactInvite";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { PersonCard } from "@/components/ui/PersonCard";
import { TextSlot } from "@/components/ui/TextSlot";
import { site } from "@/config/site";
import { mission, vision } from "@/content/about";
import { board, diplomates } from "@/content/people";
import { projects } from "@/content/projects";
import { services } from "@/content/services";

const stripVisibility = ["", "", "", "sm:max-lg:hidden", "max-lg:hidden"];

export default function Home() {
  const officers = board.slice(0, 3);
  const featuredDiplomates = diplomates.filter((p) => !p.role);

  return (
    <>
      {/* Main banner */}
      <section className="wrap grid items-center gap-10 py-10 lg:min-h-[calc(100dvh-4.5rem-28px)] lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:py-12">
        <div>
          <p className="text-lg font-semibold text-blue">{site.name}</p>
          <h1 className="mt-4 font-display text-5xl font-extrabold sm:text-6xl xl:text-7xl">{site.slogan}</h1>
          <p className="lead mt-6 max-w-[40ch]">
            We create spaces where people, communities and organisations can talk, explore differences and find new possibilities together.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/about" className="btn btn--green">
              About the institute
            </Link>
            <Link href="/projects" className="btn btn--line">
              See our projects
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3 sm:gap-4">
          <div className="rise col-span-3 sm:col-span-2 sm:row-span-2">
            <ImageSlot id="home-hero" priority sizes="(min-width: 1024px) 35vw, 100vw" className="aspect-[4/3] sm:aspect-auto sm:h-full" />
          </div>
          <div className="rise max-sm:hidden [--i:1]">
            <ImageSlot id="home-hero-2" sizes="18vw" className="aspect-[3/4]" />
          </div>
          <div className="rise max-sm:hidden [--i:2]">
            <ImageSlot id="home-hero-3" sizes="18vw" className="aspect-[3/4]" />
          </div>
        </div>
      </section>
      <div className="chevrons" aria-hidden />

      {/* About the institute */}
      <section className="section bg-paper">
        <div className="wrap grid items-center gap-10 md:grid-cols-2 lg:gap-20">
          <ImageSlot id="home-about" sizes="(min-width: 768px) 50vw, 100vw" />
          <div>
            <h2 className="h2">About the institute</h2>
            <p className="mt-5">
              At Deep Democracy Institute Kenya, we believe that every voice matters. We create spaces where individuals, communities and
              organisations can engage in meaningful dialogue, explore differences, build relationships and discover new possibilities for
              collective transformation.
            </p>
            <Link href="/about" className="text-link mt-6 inline-block">
              Read our story and values
            </Link>
          </div>
        </div>
      </section>

      {/* Vision and mission */}
      <section className="on-dark section bg-green text-cream">
        <div className="wrap">
          <h2 className="text-xl font-semibold text-gold">Our vision</h2>
          <p className="mt-4 max-w-[34ch] font-display text-3xl leading-tight font-semibold tracking-tight md:text-5xl">{vision}</p>
          <div className="mt-12 md:ml-auto md:w-1/2">
            <h2 className="text-xl font-semibold text-gold">Our mission</h2>
            <p className="mt-4 text-lg md:text-xl">{mission}</p>
          </div>
        </div>
      </section>

      {/* What we do */}
      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-20">
          <div>
            <h2 className="h2">What we do</h2>
            <ul className="mt-10 grid gap-x-12 gap-y-9 sm:grid-cols-2">
              {services.map((s) => (
                <li key={s.slug}>
                  <h3 className="text-xl font-semibold">
                    <Link href={`/services#${s.slug}`} className="decoration-gold decoration-2 underline-offset-4 hover:underline">
                      {s.title}
                    </Link>
                  </h3>
                  <p className="mt-2">{s.summary}</p>
                </li>
              ))}
            </ul>
          </div>
          <ImageSlot id="home-services" sizes="(min-width: 1024px) 35vw, 100vw" className="aspect-[4/3] lg:aspect-[4/5]" />
        </div>
      </section>

      {/* Featured projects */}
      <section className="section bg-paper">
        <div className="wrap">
          <h2 className="h2">Featured projects</h2>
          <ul className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-5">
            {projects.map((p, i) => (
              <li key={p.slug} className={i === 0 || i === 3 ? "md:col-span-3" : "md:col-span-2"}>
                <Link href={`/projects/${p.slug}`} className="group block">
                  <ImageSlot
                    id={`project-${p.slug}`}
                    sizes="(min-width: 768px) 60vw, 100vw"
                    className="aspect-[4/3] md:aspect-auto md:h-80 lg:h-96"
                  />
                  <h3 className="h3 mt-5 decoration-gold decoration-2 underline-offset-4 group-hover:underline">{p.title}</h3>
                  <p className="mt-2 max-w-[55ch]">{p.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Meet our team */}
      <section className="section">
        <div className="wrap">
          <h2 className="h2">Meet our team</h2>
          <p className="lead mt-4">The people who lead the institute, and the diplomates who have taken part in its diploma programme.</p>
          <ul className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3">
            {[...officers, ...featuredDiplomates].map((p) => (
              <li key={p.slug}>
                <PersonCard person={p} note={p.role ?? "Diplomate"} />
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
            <Link href="/board" className="text-link">
              See the full board
            </Link>
            <Link href="/diplomates" className="text-link">
              See all diplomates
            </Link>
          </div>
        </div>
      </section>

      {/* News and events */}
      <section className="section bg-paper">
        <div className="wrap">
          <h2 className="h2">News and events</h2>
          <div className="mt-10 grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-14">
            <article>
              <ImageSlot id="news-feature" sizes="(min-width: 1024px) 55vw, 100vw" />
              <TextSlot className="mt-5" need="headline, date and two-line summary of the lead story" />
            </article>
            <div className="grid content-start gap-8">
              {[1, 2].map((n) => (
                <article key={n} className="grid grid-cols-[2fr_3fr] items-start gap-5">
                  <ImageSlot id={`event-${n}`} sizes="(min-width: 1024px) 18vw, 40vw" />
                  <TextSlot need={`name, date and venue of upcoming event ${n}`} />
                </article>
              ))}
              <Link href="/news" className="text-link justify-self-start">
                All news and events
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Photo strip */}
      <section aria-label="Photos from our activities" className="bg-paper pb-16 md:pb-24">
        <div className="wrap grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {stripVisibility.map((visibility, i) => (
            <div key={i} className={visibility}>
              <ImageSlot id={`home-strip-${i + 1}`} sizes="(min-width: 1024px) 20vw, 50vw" />
            </div>
          ))}
        </div>
      </section>

      <ContactInvite />
    </>
  );
}
