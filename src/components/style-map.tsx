"use client";

import { useState } from "react";
import { studios, threads } from "@/data/studios";
import { PhotoCard } from "@/components/photo-card";
import { cn } from "@/lib/utils";

export function StyleMap() {
  const [thread, setThread] = useState<string>("全站");

  return (
    <div>
      <div className="flex gap-2 overflow-x-auto bg-paper/90 px-5 py-4 md:px-10">
        {threads.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setThread(item)}
            className={cn(
              "shrink-0 rounded-full border px-3 py-1.5 font-ui text-xs",
              thread === item ? "border-garnet bg-garnet text-paper" : "border-ink/20 bg-paper",
            )}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3">
        {studios.map((studio) => {
          const on = studio.threads.includes(thread);
          return (
            <div key={studio.slug} className={cn("transition", on ? "opacity-100" : "opacity-40")}>
              <PhotoCard
                stillId={studio.stills[0] ?? studio.cover ?? "holly-evening"}
                href={`/studios/${studio.slug}`}
                kicker={studio.years}
                title={studio.name}
                text={studio.gloss}
              />
            </div>
          );
        })}
        <div className={cn(thread === "秘书" || thread === "全站" ? "opacity-100" : "opacity-40")}>
          <PhotoCard
            stillId="nat-silk"
            href="/downblouse"
            kicker="机位，不是品牌"
            title="下视领口"
            text="这张是正面的着衣棚拍，用来对照那个从领口上方看下去的角度。不链接偷拍。"
          />
        </div>
      </div>
    </div>
  );
}