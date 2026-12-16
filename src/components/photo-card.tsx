import Image from "next/image";
import Link from "next/link";
import { getStill } from "@/data/stills";
import { cn } from "@/lib/utils";

export function PhotoCard({
  stillId,
  frames,
  href,
  kicker,
  title,
  text,
  className,
}: {
  stillId: string;
  frames?: string[];
  href: string;
  kicker: string;
  title: string;
  text: string;
  className?: string;
}) {
  const still = getStill(stillId);
  const extras = (frames ?? []).filter((id) => id !== stillId).slice(0, 3);
  return (
    <Link
      href={href}
      className={cn("group flex h-full flex-col overflow-hidden bg-ink text-paper", className)}
    >
      <span className="relative block aspect-[3/4] w-full">
        <Image
          src={still.src}
          alt={still.alt}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover object-[center_18%] transition duration-700 group-hover:scale-[1.03]"
        />
      </span>
      <span className="flex flex-1 flex-col gap-2 bg-ink px-4 py-4">
        {extras.length > 0 ? (
          <span className="flex gap-2">
            {extras.map((id) => {
              const frame = getStill(id);
              return (
                <span key={id} className="relative h-16 w-12 overflow-hidden border border-paper/40">
                  <Image src={frame.src} alt="" fill sizes="48px" className="object-cover" />
                </span>
              );
            })}
          </span>
        ) : null}
        <span className="font-ui text-[11px] tracking-[0.18em] text-blush uppercase">{kicker}</span>
        <span className="font-serif text-3xl leading-tight">{title}</span>
        <span className="line-clamp-3 text-sm leading-relaxed text-paper/85">{text}</span>
      </span>
    </Link>
  );
}
