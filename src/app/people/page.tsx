import type { Metadata } from "next";
import { Mast } from "@/components/mast";
import { StillFrame } from "@/components/still-frame";
import { models } from "@/data/models";
import { stillsForModel } from "@/data/stills";

export const metadata: Metadata = { title: "人物" };

export default function PeoplePage() {
  return (
    <main>
      <Mast
        stillId="nat-bride-2"
        kicker="已核年龄"
        title="四个人。多一个未核的都不加。"
        lede="每个人下面是多套公开宣传照，不是一张头像。当代三位于2026年的试看册中已超过三十岁。早期曾在二十一岁以前工作的人，只使用能算清年龄的后期照片。"
      />
      <div className="space-y-16 px-5 py-10 md:px-10">
        {models.map((model) => (
          <section key={model.slug} id={model.slug} className="scroll-mt-24">
            <h2 className="font-display text-4xl md:text-5xl">{model.name}</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink/75">{model.born}</p>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/75">{model.sources}</p>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/75">{model.note}</p>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {stillsForModel(model.slug).map((still) => (
                <StillFrame key={still.id} id={still.id} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
