"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { moreSets } from "@/data/more-sets";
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
        {visible.filter((studio) => studio.stills.length > 0).map((studio) => {
          const frames = studio.stills.filter((id) => !id.endsWith("-2"));
          return (
            <PhotoCard
              key={studio.slug}
              stillId={frames[0]}
              frames={frames.slice(0, 4)}
              href={`/studios/${studio.slug}`}
              kicker={studio.years}
              title={studio.name}
              text={studio.gloss}
            />
          );
        })}
        {thread === "全部"
          ? moreSets.slice(0, 2).map((set) => (
              <PhotoCard
                key={set.stillId}
                stillId={set.stillId}
                frames={[...set.frames]}
                href={set.href}
                kicker={set.kicker}
                title={set.title}
                text={set.text}
              />
            ))
          : null}
      </div>
      {visible.some((studio) => studio.stills.length === 0) ? (
        <p className="px-5 py-5 text-sm leading-relaxed text-ink/70 md:px-10">
          {visible
            .filter((studio) => studio.stills.length === 0)
            .map((studio, index) => (
              <span key={studio.slug}>
                {index > 0 ? "、" : null}
                <Link href={`/studios/${studio.slug}`} className="underline decoration-ink/30">
                  {studio.name}
                </Link>
              </span>
            ))}
          没有核到属于它们自己的宣传照，所以不放进照片格子。
        </p>
      ) : null}
    </div>
  );
}
