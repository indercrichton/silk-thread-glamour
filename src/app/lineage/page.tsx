import type { Metadata } from "next";
import Link from "next/link";
import { Mast } from "@/components/mast";
import { StillFrame } from "@/components/still-frame";
import { lineage } from "@/data/lineage";

export const metadata: Metadata = { title: "谱系" };

export default function LineagePage() {
  return (
    <main>
      <Mast
        stillId="bettie-page"
        kicker="谱系"
        title="从墙上的海报，到按套出售的丝袜。"
        lede="年份只写有公开记录的节点。开篇这张是权利人释放的 Bettie Page 宣传肖像，不是后来任何一家英国棚的套图。"
      />
      <div className="grid gap-10 px-5 py-10 md:grid-cols-[0.8fr_1.2fr] md:px-10">
        <StillFrame id="bettie-page" priority />
        <ol className="space-y-8">
          {lineage.map((event) => (
            <li key={event.title} className="grid grid-cols-[6.5rem_1fr] gap-4 border-t border-ink/15 pt-5">
              <p className="font-ui text-xs tracking-wide text-garnet">{event.year}</p>
              <div>
                <h2 className="font-serif text-2xl">
                  {event.href ? <Link href={event.href}>{event.title}</Link> : event.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink/75">{event.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </main>
  );
}
