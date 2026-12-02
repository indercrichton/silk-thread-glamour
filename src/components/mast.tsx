import Image from "next/image";
import { getStill } from "@/data/stills";

export function Mast({
  kicker,
  title,
  lede,
  stillId = "holly-evening",
}: {
  kicker: string;
  title: string;
  lede: string;
  stillId?: string;
}) {
  const still = getStill(stillId);
  return (
    <header className="relative min-h-[58vh] overflow-hidden bg-ink text-paper">
      <Image
        src={still.src}
        alt={still.alt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-[center_20%]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/55 to-ink/20" />
      <div className="relative flex min-h-[58vh] flex-col justify-end px-5 py-10 md:px-10 md:py-14">
        <p className="font-ui text-[11px] tracking-[0.28em] text-blush uppercase">{kicker}</p>
        <h1 className="mt-3 max-w-4xl font-serif text-4xl leading-[1.12] md:text-6xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-paper/85">{lede}</p>
      </div>
    </header>
  );
}
