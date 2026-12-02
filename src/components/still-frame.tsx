"use client";

import Image from "next/image";
import { getModel } from "@/data/models";
import { getStill } from "@/data/stills";
import { getStudio } from "@/data/studios";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { useState } from "react";

export function StillFrame({
  id,
  className,
  priority = false,
  caption = true,
}: {
  id: string;
  className?: string;
  priority?: boolean;
  caption?: boolean;
}) {
  const still = getStill(id);
  const model = getModel(still.model);
  const studio = getStudio(still.studio);
  const [open, setOpen] = useState(false);

  return (
    <figure className={cn("min-w-0", className)}>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group relative block w-full overflow-hidden bg-ink/5 text-left"
      >
        <span className="relative block aspect-[3/4] w-full">
          <Image
            src={still.src}
            alt={still.alt}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, 40vw"
            className="object-cover transition duration-700 group-hover:scale-[1.025]"
          />
        </span>
      </button>
      {caption ? (
        <figcaption className="mt-3 space-y-1">
          <p className="font-serif text-xl text-ink">{model.name}</p>
          <p className="text-sm leading-relaxed text-ink/70">{still.wardrobe}</p>
          <p className="font-ui text-[11px] tracking-wide text-ink/50">
            {still.taken} · {still.ageAtPicture}
          </p>
        </figcaption>
      ) : null}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_16rem] md:gap-6">
            <div className="relative h-[min(68dvh,720px)] bg-ink/5">
              <Image
                src={still.src}
                alt={still.alt}
                fill
                sizes="70vw"
                className="object-contain"
              />
            </div>
            <div className="pr-10">
              <DialogTitle>{model.name}</DialogTitle>
              <DialogDescription className="mt-2">{still.caption}</DialogDescription>
              <dl className="mt-4 space-y-2 text-sm leading-relaxed">
                <div>
                  <dt className="font-ui text-[11px] tracking-[0.16em] text-garnet uppercase">
                    服装
                  </dt>
                  <dd>{still.wardrobe}</dd>
                </div>
                <div>
                  <dt className="font-ui text-[11px] tracking-[0.16em] text-garnet uppercase">
                    年龄
                  </dt>
                  <dd>
                    {model.born}。{still.ageAtPicture}
                  </dd>
                </div>
                <div>
                  <dt className="font-ui text-[11px] tracking-[0.16em] text-garnet uppercase">
                    出处
                  </dt>
                  <dd>{still.credit}</dd>
                </div>
              </dl>
              <a
                href={still.setUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-block font-ui text-sm text-green underline decoration-green/30 underline-offset-4"
              >
                {studio ? `查看来源：${studio.name}` : "打开来源页"}
              </a>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </figure>
  );
}
