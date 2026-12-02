import type { Metadata } from "next";
import { Mast } from "@/components/mast";
import { StudioBrowser } from "@/components/studio-browser";

export const metadata: Metadata = { title: "棚社" };

export default function StudiosPage() {
  return (
    <main>
      <Mast
        stillId="chloe-party"
        kicker="档案"
        title="能核到的棚，才立一档。"
        lede="中心是 OT Publishing 一脉的英国轻挑站。每张卡片都是已核年龄的官方宣传照。没有本档试看的名字，会标明画面来自别处。"
      />
      <StudioBrowser />
    </main>
  );
}
