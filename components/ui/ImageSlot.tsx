import Image from "next/image";
import { ImageIcon } from "@phosphor-icons/react/ssr";
import { imageSlots } from "@/content/images";
import filled from "@/generated/images.json";

type Props = {
  id: string;
  /** Set the aspect ratio here when the layout needs a different crop from the slot's own shape */
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Logos must not be cropped */
  contain?: boolean;
};

/** Shows the client's photo if one has been supplied, otherwise a labelled placeholder. */
export function ImageSlot({ id, className = "", sizes = "100vw", priority, contain }: Props) {
  const slot = imageSlots[id];
  if (!slot) throw new Error(`Unknown image slot "${id}". Add it to content/images.ts`);

  const src = (filled as Record<string, string>)[id];
  const ratio = /\baspect-|\bh-/.test(className) ? undefined : { aspectRatio: `${slot.width} / ${slot.height}` };

  if (src) {
    return (
      <div className={`relative overflow-hidden rounded-brand bg-sand ${className}`} style={ratio}>
        <Image
          src={src}
          alt={slot.alt ?? slot.brief}
          fill
          sizes={sizes}
          preload={priority}
          className={contain ? "object-contain p-4" : "object-cover"}
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`Photo to be supplied: ${slot.brief}`}
      className={`@container relative overflow-hidden rounded-brand bg-sand bg-[url(/patterns/beads.svg)] ${className}`}
      style={ratio}
    >
      <div className="absolute inset-1.5 flex flex-col items-center justify-center gap-1 rounded-[2px] border border-dashed border-green/50 p-2 text-center leading-snug text-green @xs:inset-3 @xs:gap-2 @xs:p-4">
        <ImageIcon aria-hidden className="size-6 shrink-0 @xs:size-9" />
        <span className="line-clamp-3 max-w-[30ch] text-xs font-semibold @xs:text-base">{slot.brief}</span>
        <span className="text-[0.6875rem] @xs:text-sm">
          {slot.width} x {slot.height} px
        </span>
        <span className="hidden text-[0.6875rem] break-all @[9rem]:block @xs:text-sm">{id}.jpg</span>
      </div>
    </div>
  );
}
