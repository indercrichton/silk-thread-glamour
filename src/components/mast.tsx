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
    <header className="bg-paper text-ink">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-ink sm:aspect-[16/9]">
        <Image
          src={still.src}
          alt={still.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_18%]"
        />
      </div>
      <div className="px-5 py-8 md:px-10 md:py-10">
        <p className="font-ui text-[11px] tracking-[0.28em] text-garnet uppercase">{kicker}</p>
        <h1 className="mt-3 max-w-4xl font-serif text-4xl leading-[1.12] md:text-6xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink/75">{lede}</p>
      </div>
    </header>
  );
}
