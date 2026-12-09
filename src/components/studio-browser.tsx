"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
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
      </div>
      {visible.some((studio) => studio.stills.length === 0) ? (
      <section className="border-t border-ink/10 px-5 py-8 md:px-10">
        <h2 className="font-serif text-2xl">没有本档宣传照</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {visible.filter((studio) => studio.stills.length === 0).map((studio) => (
            <li key={studio.slug}>
              <Link href={`/studios/${studio.slug}`} className="block border border-ink/15 px-4 py-3">
                <span className="font-ui text-[11px] tracking-[0.16em] text-garnet uppercase">{studio.years}</span>
                <span className="mt-1 block font-serif text-2xl">{studio.name}</span>
                <span className="mt-1 block text-sm text-ink/70">{studio.gloss}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      ) : null}
    </div>
  );
}
