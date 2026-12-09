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
        lede="点亮丝袜、秘书、缎面、不透明、叠穿、晚装或刊物。不在这条线上的卡片会压暗，照片本身不发白。没有本档宣传照的名字单独列在下面，不借用别人的肖像。"
      />
      <StyleMap />
    </main>
  );
}
