import type { Metadata } from "next";
import Link from "next/link";
import { Mast } from "@/components/mast";
import { StillFrame } from "@/components/still-frame";
import { lineage } from "@/data/lineage";

export const metadata: Metadata = { title: "谱系" };

export default function LineagePage() {
  const pictured = lineage.filter((event) => (event.stills?.length ?? 0) > 0);
  const plain = lineage.filter((event) => (event.stills?.length ?? 0) === 0);

  return (
    <main>
      <Mast
        stillId="ot-chloe-grey"
        kicker="谱系"
        title="从墙上的海报，到按套出售的丝袜。"
        lede="有本档宣传照的年份，用不同的人、不同的套来排。没有核到本档图的刊物，只在末尾写一行。"
      />
      <div className="space-y-16 px-5 py-10 md:px-10">
        {pictured.map((event) => (
          <section key={event.title}>
            <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="font-ui text-[11px] tracking-[0.2em] text-garnet">{event.year}</p>
                <h2 className="mt-1 font-serif text-3xl">
                  {event.href ? <Link href={event.href}>{event.title}</Link> : event.title}
                </h2>
              </div>
              <p className="max-w-xl text-sm leading-relaxed text-ink/70">{event.text}</p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {event.stills?.map((id) => (
                <StillFrame key={id} id={id} />
              ))}
            </div>
          </section>
        ))}
      </div>
      <p className="border-t border-ink/10 px-5 py-6 text-sm leading-relaxed text-ink/70 md:px-10">
        {plain.map((event) => event.title).join("、")}
        有出版或论文记录，没有核到属于它们自己的宣传照，所以不放进画面。
        {plain.map((event) =>
          event.href ? (
            <Link key={event.title} href={event.href} className="ml-3 underline decoration-ink/30">
              {event.title}
            </Link>
          ) : null,
        )}
      </p>
    </main>
  );
}
