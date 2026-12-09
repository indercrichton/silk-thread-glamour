import type { Metadata } from "next";
import { Mast } from "@/components/mast";
import { StillFrame } from "@/components/still-frame";

export const metadata: Metadata = { title: "下视领口" };

const frames = [
  "holly-officegirl",
  "holly-officegirl-2",
  "honour-suit",
  "honour-suit-2",
  "nat-silk",
  "nat-silk-sec",
  "nat-sec-pink",
  "chloe-sec-pink",
];

export default function DownblousePage() {
  return (
    <main>
      <Mast
        stillId="holly-officegirl"
        kicker="机位 · 不是品牌"
        title="下视领口，只在约定好的棚里成立。"
        lede="页眉这张是正面的着衣棚拍：衬衫还扣着。真正的下视机位要从领口上方看下去。下面八张公开试看都不是那个角度，它们用来把职业棚拍和偷拍分开。"
      />
      <div className="max-w-2xl px-5 py-10 md:px-10">
        <div className="prose-ledger text-base leading-8">
          <p>
            英文 downblouse 在公开网络上大多指向没有约定的俯视。那种影像拍摄的是不知道自己入画的人。它不是风格研究的材料，本图志不收录、不链接、也不解释拍摄方法。
          </p>
          <p>
            职业用法要四件事同时在场：已预约的模特、仍穿着的上衣、布好的棚灯、以及一个从上方进入领口的机位。少一件，就用别的词。
          </p>
          <p>
            下面的照片来自 OnlyTease、Only-Secretaries 和 Only Silk and Satin 的公开试看册。衬衫、西装或缎面上衣都穿着，办公室是布景，机位在正面或侧面。在这些册子里没有找到从领口上方看下去的一帧，所以这里不把它们改名叫下视领口，也不挂任何以这个词做招牌的站点。
          </p>
        </div>
      </div>
      <section className="grid gap-6 px-5 pb-12 sm:grid-cols-2 lg:grid-cols-4 md:px-10">
        {frames.map((id) => (
          <StillFrame key={id} id={id} />
        ))}
      </section>
    </main>
  );
}
