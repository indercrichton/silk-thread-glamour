import type { Metadata } from "next";
import { Mast } from "@/components/mast";
import { StillFrame } from "@/components/still-frame";

export const metadata: Metadata = { title: "读一套" };

const steps = [
  {
    still: "osec-holly-knit",
    title: "预约，而不是路过",
    text: "模特知道日期、地点和这套要拍的衣服。办公室、卧室和镜子都是布景。这张是 Only-Secretaries 官方模特页上的封面，不是路过的工位。",
  },
  {
    still: "opq-nat-teal",
    title: "服装是主语",
    text: "一套通常先决定丝袜、缎面、不透明或秘书。灯为面料服务。青色连裤袜在这张 Only-Opaques 封面上就是句子本身。",
  },
  {
    still: "ot-chloe-grey",
    title: "顺序构成轻挑",
    text: "灰色短裙还在身上，侧面已经看见吊袜带。轻挑是这个顺序，不是突然换一个人。",
  },
];

export default function CraftPage() {
  return (
    <main>
      <Mast
        stillId="ot-chloe-grey"
        kicker="怎么读"
        title="一套图是一次工作，不是一张捡来的照片。"
        lede="三步各用一套不同的官方封面。页末仍是同一套 OnlyTease 试看册里的顺序。"
      />
      <ol className="grid gap-8 px-5 py-10 md:grid-cols-3 md:px-10">
        {steps.map((step, index) => (
          <li key={step.title}>
            <StillFrame id={step.still} priority={index === 0} />
            <p className="mt-4 font-ui text-[11px] tracking-[0.2em] text-gold">0{index + 1}</p>
            <h2 className="mt-2 font-serif text-2xl">{step.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink/75">{step.text}</p>
          </li>
        ))}
      </ol>
      <section className="border-t border-ink/10 px-5 py-10 md:px-10">
        <h2 className="font-serif text-3xl">同一套里的三帧</h2>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink/70">
          Chloe Toy 的灰色挂脖短裙。索引在 oascash.com，不是 OnlyTease 自己的网站。水印保留。
        </p>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <StillFrame id="chloe-party" />
          <StillFrame id="chloe-party-2" />
          <StillFrame id="chloe-reveal" />
        </div>
      </section>
    </main>
  );
}
