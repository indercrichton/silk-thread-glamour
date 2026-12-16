"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { models } from "@/data/models";
import { stills } from "@/data/stills";
import { studios } from "@/data/studios";
import { terms } from "@/data/terms";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const links = [
  { href: "/scenes", label: "整场" },
  { href: "/studios", label: "棚社" },
  { href: "/map", label: "星图" },
  { href: "/glossary", label: "词表" },
  { href: "/lineage", label: "谱系" },
  { href: "/downblouse", label: "领口" },
  { href: "/craft", label: "读一套" },
  { href: "/people", label: "人物" },
];

type Hit = { href: string; title: string; hint: string; hay: string };

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [menu, setMenu] = useState(false);

  const index = useMemo<Hit[]>(() => {
    return [
      ...studios.map((studio) => ({
        href: `/studios/${studio.slug}`,
        title: studio.name,
        hint: studio.gloss,
        hay: `${studio.name} ${studio.gloss} ${studio.summary}`,
      })),
      ...terms.map((term) => ({
        href: `/glossary/${term.slug}`,
        title: term.title,
        hint: term.en,
        hay: `${term.title} ${term.en} ${term.summary}`,
      })),
      ...models.map((model) => ({
        href: `/people#${model.slug}`,
        title: model.name,
        hint: "人物",
        hay: model.name,
      })),
      ...stills.map((still) => ({
        href: `/studios/${still.studio}`,
        title: still.wardrobe,
        hint: still.taken,
        hay: `${still.wardrobe} ${still.caption} ${still.alt}`,
      })),
    ];
  }, []);

  const hits =
    query.trim().length === 0
      ? index.slice(0, 6)
      : index
          .filter((item) => item.hay.toLowerCase().includes(query.trim().toLowerCase()))
          .slice(0, 12);

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/90 backdrop-blur">
      <div className="flex items-center gap-4 px-4 py-3 md:px-8">
        <Link href="/" className="font-display text-xl tracking-tight text-ink">
          丝缕图志
        </Link>
        <nav className="ml-auto hidden items-center gap-4 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "font-ui text-xs tracking-[0.16em] uppercase",
                pathname.startsWith(link.href) ? "text-garnet" : "text-ink/70 hover:text-ink",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Button
          variant="line"
          size="sm"
          className="ml-auto lg:ml-2"
          onClick={() => setOpen(true)}
        >
          <Search className="h-3.5 w-3.5" />
          检索
        </Button>
        <Sheet open={menu} onOpenChange={setMenu}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="lg:hidden" aria-label="打开菜单">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetTitle>目录</SheetTitle>
            <nav className="mt-8 flex flex-col gap-4">
              <Link href="/" onClick={() => setMenu(false)} className="font-serif text-2xl">
                图志首页
              </Link>
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenu(false)}
                  className="font-serif text-2xl"
                >
                  {link.label}
                </Link>
              ))}
              <Link href="/colophon" onClick={() => setMenu(false)} className="font-serif text-2xl">
                来源
              </Link>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="top-[12%] translate-y-0">
          <DialogTitle>检索棚社、词和人物</DialogTitle>
          <DialogDescription>按中文或英文碎片查找。结果来自本站已写入的档案。</DialogDescription>
          <Input
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="例如：丝袜、秘书、Chloe、Kamera"
            className="mt-4"
          />
          <ul className="mt-4 max-h-80 space-y-1 overflow-auto">
            {hits.map((hit) => (
              <li key={`${hit.href}-${hit.title}`}>
                <Link
                  href={hit.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline justify-between gap-4 rounded-sm px-2 py-2 hover:bg-ink/5"
                >
                  <span className="font-serif text-lg">{hit.title}</span>
                  <span className="shrink-0 font-ui text-[11px] tracking-wide text-ink/50">
                    {hit.hint}
                  </span>
                </Link>
              </li>
            ))}
            {hits.length === 0 ? (
              <li className="px-2 py-6 text-sm text-ink/60">没有对上的条目。</li>
            ) : null}
          </ul>
        </DialogContent>
      </Dialog>
    </header>
  );
}
