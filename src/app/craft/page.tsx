import type { Metadata } from "next";
import { Mast } from "@/components/mast";
import { StillFrame } from "@/components/still-frame";

export const metadata: Metadata = { title: "读一套" };

const steps = [
  {
    title: "预约，而不是路过",
    text: "模特知道日期、地点和这套要拍的衣服。办公室、卧室和镜子都是布景。百叶窗和假植物反复出现，是因为它们属于棚，不属于某个人的真实工位。",
  },
  {
    title: "年龄先于发布",
    text: "出版者的2257声明把门槛放在十八岁。本图志把门槛放在二十一岁，并且只采用能对上出生日期和文件月份的公开试看。对不上的人，整套都不出现。",
  },
  {
    title: "服装是主语",
    text: "一套通常先决定丝袜、缎面、不透明或秘书。灯为面料服务。金属绿和酒红缎如果没有棚灯，就只是衣服，不是这张照片。",
  },
  {
    title: "顺序构成轻挑",
    text: "页末三张来自同一套 OnlyTease 试看册：裙子还在、侧身拨开、再往后吊袜带进入画面。轻挑是这个顺序。",
  },
];

export default function CraftPage() {
  return (
    <main>
      <Mast
        stillId="chloe-reveal"
        kicker="怎么读"
        title="一套图是一次工作，不是一张捡来的照片。"
        lede="从预约到公开试看册，中间有年龄、服装、灯光和顺序。下面用同一套里的多张宣传照把这个顺序摊开。"
      />
      <ol className="grid gap-px bg-ink/10 md:grid-cols-2">
        {steps.map((step, index) => (
          <li key={step.title} className="bg-paper px-5 py-8 md:px-8">
            <p className="font-ui text-[11px] tracking-[0.2em] text-gold">0{index + 1}</p>
            <h2 className="mt-2 font-serif text-2xl">{step.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink/75">{step.text}</p>
          </li>
        ))}
      </ol>
      <section className="grid gap-6 px-5 py-10 md:grid-cols-3 md:px-10">
        <StillFrame id="chloe-party" priority />
        <StillFrame id="chloe-party-2" />
        <StillFrame id="chloe-reveal" />
      </section>
    </main>
  );
}
