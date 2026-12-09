"use client";

import { useMemo, useState } from "react";
import { studios, threads } from "@/data/studios";
import { PhotoCard } from "@/components/photo-card";
import { cn } from "@/lib/utils";

export function StudioBrowser() {
  const [thread, setThread] = useState<(typeof threads)[number] | "全部">("全部");
  const visible = useMemo(
    () =>
      thread === "全部" ? studios : studios.filter((studio) => studio.threads.includes(thread)),
    [thread],
  );

  return (
    <div>
      <div className="flex gap-2 overflow-x-auto bg-paper/90 px-5 py-4 md:px-10">
        {(["全部", ...threads] as const).map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setThread(item)}
            className={cn(
              "shrink-0 rounded-full border px-3 py-1.5 font-ui text-xs tracking-wide",
              thread === item ? "border-ink bg-ink text-paper" : "border-ink/20 bg-paper text-ink/70",
            )}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="grid sm:grid-cols-2 xl:grid-cols-3">
        {visible.map((studio) => {
          const frames = studio.stills.filter((id) => !id.endsWith("-2"));
          return (
            <PhotoCard
              key={studio.slug}
              stillId={frames[0] ?? studio.cover ?? "holly-evening"}
              frames={frames.slice(0, 4)}
              href={`/studios/${studio.slug}`}
              kicker={studio.years}
              title={studio.name}
              text={studio.stills[0] ? studio.gloss : (studio.coverNote ?? studio.gloss)}
            />
          );
        })}
      </div>
    </div>
  );
}
