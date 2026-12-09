"use client";

import { useState } from "react";
import Link from "next/link";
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
      <section className="border-t border-ink/10 px-5 py-8 md:px-10">
        <h2 className="font-serif text-2xl">没有本档宣传照</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/70">
          这些名字能核到出版记录。没有找到可以确认属于它们自己的宣传照，所以不借用别人的肖像，也不把同一张脸铺开。
        </p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {unnamed.map((studio) => {
            const on = thread === "全部" || studio.threads.includes(thread);
            return (
              <li key={studio.slug} className={cn(on ? "opacity-100" : "opacity-45")}>
                <Link href={`/studios/${studio.slug}`} className="block border border-ink/15 px-4 py-3">
                  <span className="font-ui text-[11px] tracking-[0.16em] text-garnet uppercase">{studio.years}</span>
                  <span className="mt-1 block font-serif text-2xl">{studio.name}</span>
                  <span className="mt-1 block text-sm text-ink/70">{studio.gloss}。档案里写了原因。</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}