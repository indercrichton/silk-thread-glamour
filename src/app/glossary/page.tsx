import type { Metadata } from "next";
import { GlossaryBrowser } from "@/components/glossary-browser";
import { Mast } from "@/components/mast";

export const metadata: Metadata = { title: "词表" };

export default function GlossaryPage() {
  return (
    <main>
      <Mast
        stillId="holly-blazer"
        kicker="风格词表"
        title="先把衣服和机位分开。"
        lede="每个词都配着一套以上的公开宣传照。轻挑、长筒袜、秘书、叠穿是服装。下视领口是机位。偷拍和校园编码是边界。"
      />
      <GlossaryBrowser />
    </main>
  );
}
