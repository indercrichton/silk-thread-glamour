"use client";

import { useEffect, useState } from "react";
import type { OfficialEmbed } from "@/data/official-embeds";

type Phase = "checking" | "ready" | "fallback" | "down";

const storageKey = (id: string) => `silk-thread-takedown:${id}`;

export function OfficialEmbedPlayer({ item }: { item: OfficialEmbed }) {
  const [phase, setPhase] = useState<Phase>("checking");

  useEffect(() => {
    if (window.localStorage.getItem(storageKey(item.id)) === "1") {
      setPhase("down");
      return;
    }
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 8000);
    fetch(`/api/embed-status?id=${encodeURIComponent(item.id)}`, { signal: controller.signal })
      .then(async (res) => {
        const data = (await res.json()) as { ok?: boolean };
        setPhase(data.ok ? "ready" : "fallback");
      })
      .catch(() => setPhase("fallback"))
      .finally(() => window.clearTimeout(timer));
    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [item.id]);

  function takeDown() {
    window.localStorage.setItem(storageKey(item.id), "1");
    setPhase("down");
  }

  return (
    <figure className="border border-ink/15 bg-paper">
      {phase === "ready" ? (
        <iframe
          src={item.embedUrl}
          title={item.title}
          className="aspect-video h-auto w-full"
          allow="fullscreen; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <div className="flex aspect-video w-full flex-col justify-end bg-ink px-5 py-6 text-paper">
          <p className="font-ui text-[11px] tracking-[0.22em] text-blush uppercase">
            {phase === "down" ? "已下架" : phase === "checking" ? "核对中" : "嵌入不可用"}
          </p>
          <p className="mt-2 max-w-xl font-serif text-2xl">
            {phase === "down"
              ? "这条已下架，播放器已关掉。"
              : phase === "checking"
                ? "正在核对官方嵌入。"
                : "官方嵌入没有通过核对，播放器不打开。"}
          </p>
          <a href={item.watchUrl} target="_blank" rel="noreferrer" className="mt-3 text-sm underline decoration-paper/40">
            到来源页查看
          </a>
        </div>
      )}
      <figcaption className="space-y-2 px-4 py-4">
        <p className="font-ui text-[11px] tracking-[0.22em] text-blush uppercase">官方嵌入 · {item.duration}</p>
        {phase === "down" ? null : <p className="font-serif text-2xl">{item.title}</p>}
        <p className="text-sm leading-relaxed text-ink/80">{item.caption}</p>
        <p className="text-sm leading-relaxed text-ink/70">
          来源：{item.channelName}。{item.corroboration}
        </p>
        <p className="text-sm leading-relaxed text-ink/60">{item.rights_basis}</p>
        <a href={item.channelUrl} target="_blank" rel="noreferrer" className="inline-block text-sm underline decoration-ink/30">
          {item.channelName} 官方频道
        </a>
        {phase === "ready" ? (
          <div>
            <button
              type="button"
              onClick={takeDown}
              className="mt-2 inline-flex h-10 items-center rounded-full border border-ink/20 px-4 font-ui text-sm"
            >
              下架这条
            </button>
          </div>
        ) : null}
      </figcaption>
    </figure>
  );
}
