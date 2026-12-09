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
        "group relative block min-h-80 overflow-hidden bg-ink text-paper",
        className,
      )}
    >
      <Image
        src={still.src}
        alt={still.alt}
        fill
        sizes="(max-width: 768px) 100vw, 33vw"
        className="object-cover transition duration-700 group-hover:scale-[1.03]"
      />
      <span className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/15 to-transparent" />
      <span className="relative flex h-full min-h-80 flex-col justify-end p-5">
        {extras.length > 0 ? (
          <span className="mb-3 flex gap-1.5">
            {extras.map((id) => {
              const frame = getStill(id);
              return (
                <span key={id} className="relative h-16 w-12 overflow-hidden border border-paper/50">
                  <Image src={frame.src} alt="" fill sizes="48px" className="object-cover" />
                </span>
              );
            })}
          </span>
        ) : null}
        <span className="font-ui text-[11px] tracking-[0.18em] text-blush uppercase">{kicker}</span>
        <span className="mt-1 font-serif text-3xl leading-tight">{title}</span>
        <span className="mt-2 line-clamp-3 text-sm leading-relaxed text-paper/85">{text}</span>
      </span>
    </Link>
  );
}
