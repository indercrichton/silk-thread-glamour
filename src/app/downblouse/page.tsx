import type { Metadata } from "next";
import { AngleDiagram } from "@/components/angle-diagram";
import { Mast } from "@/components/mast";
import { StillFrame } from "@/components/still-frame";

export const metadata: Metadata = { title: "下视领口" };

export default function DownblousePage() {
  return (
    <main>
      <Mast
        stillId="nat-silk"
        kicker="机位 · 不是品牌"
        title="下视领口，只在约定好的棚里成立。"
        lede="页眉这张是正面的着衣棚拍：衬衫还穿着。真正的下视机位要从领口上方看下去。街拍和隐蔽镜头不叫这个类型，本页也不提供它们的入口。"
      />
      <div className="grid gap-8 px-5 py-10 md:grid-cols-2 md:px-10">
        <AngleDiagram />
        <div className="prose-ledger text-base leading-8">
          <p>
            英文 downblouse 在公开网络上大多指向没有约定的俯视。那种影像拍摄的是不知道自己入画的人。它不是风格研究的材料，本图志不收录、不链接、也不解释拍摄方法。
          </p>
          <p>
            职业用法要四件事同时在场：已预约并且能确认年满二十一岁的模特、仍穿着的上衣、布好的棚灯、以及一个从上方进入领口的机位。少一件，就用别的词。
          </p>
          <p>
            下面两张照片故意不是这个机位。它们是 Only Silk and Satin 与 Only-Secretaries 的正面棚拍：衬衫或外套穿在身上，办公室是布景。放在一起，是为了把“着衣的职业套图”和“从领口上方看下去的那一个角度”分开。本次没有核到一家可以安全引用、并且明确只做这个机位的职业棚，所以这里不挂任何以这个词做招牌的站点。
          </p>
        </div>
      </div>
      <section className="grid gap-6 px-5 pb-12 sm:grid-cols-2 md:px-10">
        <StillFrame id="nat-silk" />
        <StillFrame id="holly-blazer" />
      </section>
    </main>
  );
}
