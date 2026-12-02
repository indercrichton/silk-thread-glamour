import type { Metadata } from "next";
import { Mast } from "@/components/mast";
import { StyleMap } from "@/components/style-map";

export const metadata: Metadata = { title: "星图" };

export default function MapPage() {
  return (
    <main>
      <Mast
        stillId="nat-green-2"
        kicker="风格地图"
        title="一条线连着一种衣服。"
        lede="点亮丝袜、秘书、缎面、不透明、叠穿、晚装或刊物。暗下去的棚社不是消失，只是不在这条线上。每张卡片都是真人的公开宣传照。"
      />
      <StyleMap />
    </main>
  );
}
