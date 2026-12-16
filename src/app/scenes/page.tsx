import type { Metadata } from "next";
import { OfficialEmbedPlayer } from "@/components/official-embed";
import { officialEmbeds } from "@/data/official-embeds";

export const metadata: Metadata = { title: "整场" };

export default function ScenesPage() {
  return (
    <main className="px-5 py-10 md:px-10">
      <p className="font-ui text-[11px] tracking-[0.28em] text-garnet uppercase">官方频道</p>
      <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-tight md:text-6xl">男女整场。</h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink/75">
        三条都是片商自己的频道发布的完整场面，时长都超过十分钟。点封面之后才打开官方播放器。播放器里若出现平台自己的年龄确认，留在那里，由打开的人点。本页不再加一道年龄门。
      </p>
      <div className="mt-8 space-y-8">
        {officialEmbeds.map((item) => (
          <OfficialEmbedPlayer key={item.id} item={item} />
        ))}
      </div>
    </main>
  );
}
