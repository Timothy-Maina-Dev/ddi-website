import Link from "next/link";
import type { SiteEvent } from "@/content/events";
import { ImageSlot } from "./ImageSlot";

export function EventCard({ event: e, compact }: { event: SiteEvent; compact?: boolean }) {
  return (
    <Link href={`/projects/${e.slug}`} className={`group grid items-start gap-5 ${compact ? "grid-cols-[2fr_3fr]" : "sm:grid-cols-[4fr_5fr] sm:gap-7"}`}>
      <ImageSlot id={`event-${e.slug}`} sizes={compact ? "(min-width: 1024px) 18vw, 40vw" : "(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw"} />
      <div>
        <h3 className={`decoration-gold decoration-2 underline-offset-4 group-hover:underline ${compact ? "text-xl font-semibold" : "h3"}`}>{e.title}</h3>
        {!compact && <p className="mt-2 text-lg">{e.subtitle}</p>}
        <p className="mt-3 font-semibold text-blue">{e.when}</p>
        <p className="mt-1">
          {e.kind}. {e.venue}
        </p>
      </div>
    </Link>
  );
}
