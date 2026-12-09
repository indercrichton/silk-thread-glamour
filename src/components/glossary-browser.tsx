"use client";

import { useMemo, useState } from "react";
import { termGroups, terms, type Term } from "@/data/terms";
import { PhotoCard } from "@/components/photo-card";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export function GlossaryBrowser() {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState<Term["group"] | "all">("all");
  const visible = useMemo(() => {
    return terms.filter((term) => {
      const inGroup = group === "all" || term.group === group;
      const needle = query.trim().toLowerCase();
      const inText =
        needle.length === 0 ||
        `${term.title} ${term.en} ${term.summary}`.toLowerCase().includes(needle);
      return inGroup && inText;
    });
  }, [group, query]);

  return (
    <div>
      <div className="flex flex-col gap-3 bg-paper/95 px-5 py-4 md:flex-row md:items-center md:px-10">
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="搜索：吊袜带、丹数、授权、偷拍"
          className="bg-paper md:max-w-sm"
        />
        <div className="flex gap-2 overflow-x-auto">
          <FilterChip active={group === "all"} onClick={() => setGroup("all")}>
            全部
          </FilterChip>
          {termGroups.map((item) => (
            <FilterChip key={item.id} active={group === item.id} onClick={() => setGroup(item.id)}>
              {item.label}
            </FilterChip>
          ))}
        </div>
      </div>
      <div className="grid sm:grid-cols-2 xl:grid-cols-3">
        {visible.map((term) => {
          const frames = term.stills.filter((id) => !id.endsWith("-2"));
          return (
            <PhotoCard
              key={term.slug}
              stillId={frames[0] ?? term.stills[0] ?? "chloe-party"}
              frames={frames.slice(0, 4)}
              href={`/glossary/${term.slug}`}
              kicker={term.en}
              title={term.title}
              text={term.summary}
            />
          );
        })}
      </div>
      {visible.length === 0 ? <p className="px-6 py-16 text-ink/60">词表里没有这个碎片。</p> : null}
    </div>
  );
}

function FilterChip({
  active,
  children,
  onClick,
}: {
  active: boolean;
  children: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "shrink-0 rounded-full border px-3 py-1.5 font-ui text-xs",
        active ? "border-ink bg-ink text-paper" : "border-ink/20 bg-paper",
      )}
    >
      {children}
    </button>
  );
}
