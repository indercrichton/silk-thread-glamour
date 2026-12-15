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
      className={cn(
        "group block overflow-hidden bg-ink text-paper md:relative md:min-h-80",
        className,
      )}
    >
      <span className="relative block aspect-[3/4] w-full md:absolute md:inset-0 md:aspect-auto">
        <Image
          src={still.src}
          alt={still.alt}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover object-[center_12%] transition duration-700 group-hover:scale-[1.03] md:object-center"
        />
      </span>
      <span className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-2/5 bg-gradient-to-t from-ink/80 to-transparent md:block" />
      <span className="flex flex-col gap-2 bg-ink px-4 py-4 md:absolute md:inset-0 md:justify-end md:bg-transparent md:p-5">
        {extras.length > 0 ? (
          <span className="flex gap-2 md:mb-1 md:gap-1.5">
            {extras.map((id) => {
              const frame = getStill(id);
              return (
                <span key={id} className="relative h-20 w-14 overflow-hidden border border-paper/50 md:h-16 md:w-12">
                  <Image src={frame.src} alt="" fill sizes="64px" className="object-cover" />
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
