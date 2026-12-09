"use client";

import { useState } from "react";
import Link from "next/link";
import { moreSets } from "@/data/more-sets";
import { studios, threads } from "@/data/studios";
import { PhotoCard } from "@/components/photo-card";
import { cn } from "@/lib/utils";

const filters = ["全部", ...threads] as const;

export function StyleMap() {
  const [thread, setThread] = useState<string>("全部");
  const pictured = studios.filter((studio) => studio.stills.length > 0);
  const unnamed = studios.filter((studio) => studio.stills.length === 0);

  return (
    <div>
      <div className="flex gap-2 overflow-x-auto bg-paper/90 px-5 py-4 md:px-10">
        {filters.map((item) => (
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
        {pictured.map((studio) => {
          const on = thread === "全部" || studio.threads.includes(thread);
          const frames = studio.stills.filter((id) => !id.endsWith("-2"));
          return (
            <div key={studio.slug} className="relative">
              <PhotoCard
                stillId={frames[0]}
                frames={frames.slice(0, 4)}
                href={`/studios/${studio.slug}`}
                kicker={studio.years}
                title={studio.name}
                text={studio.gloss}
              />
              {on ? null : <span className="pointer-events-none absolute inset-0 bg-ink/55" />}
            </div>
          );
        })}
        {moreSets.map((set) => {
          const on = thread === "全部" || (set.threads as readonly string[]).includes(thread);
          return (
            <div key={set.stillId} className="relative">
              <PhotoCard
                stillId={set.stillId}
                frames={[...set.frames]}
                href={set.href}
                kicker={set.kicker}
                title={set.title}
                text={set.text}
              />
              {on ? null : <span className="pointer-events-none absolute inset-0 bg-ink/55" />}
            </div>
          );
        })}
        <div className="relative">
          <PhotoCard
            stillId="holly-officegirl"
            frames={["holly-officegirl", "honour-suit", "nat-silk-sec", "chloe-sec-pink"]}
            href="/downblouse"
            kicker="机位，不是品牌"
            title="下视领口"
            text="这几张都是正面的着衣棚拍，用来对照那个从领口上方看下去的角度。不链接偷拍。"
          />
          {thread === "全部" || thread === "秘书" || thread === "全站" ? null : (
            <span className="pointer-events-none absolute inset-0 bg-ink/55" />
          )}
        </div>
      </div>
      <p className="px-5 py-5 text-sm leading-relaxed text-ink/70 md:px-10">
        {unnamed.map((studio, index) => (
          <span key={studio.slug}>
            {index > 0 ? "、" : null}
            <Link href={`/studios/${studio.slug}`} className="underline decoration-ink/30">
              {studio.name}
            </Link>
          </span>
        ))}
        {" "}
        有出版记录，没有核到属于它们自己的宣传照，所以不放进照片格子。
      </p>
    </div>
  );
}