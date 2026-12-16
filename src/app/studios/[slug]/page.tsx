import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import { OfficialEmbedPlayer } from "@/components/official-embed";
import { ShortPreview } from "@/components/short-preview";
import { StillFrame } from "@/components/still-frame";
import { embedsForStudio } from "@/data/official-embeds";
import { previewForStudio } from "@/data/previews";
import { getStill } from "@/data/stills";
import { getStudio, studios } from "@/data/studios";
import { getTerm } from "@/data/terms";

export function generateStaticParams() {
  return studios.map((studio) => ({ slug: studio.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const studio = getStudio(slug);
  return { title: studio?.name ?? "棚社" };
}

export default async function StudioPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const studio = getStudio(slug);
  if (!studio) notFound();
  const preview = previewForStudio(slug);
  const embeds = embedsForStudio(slug);

  return (
    <main>
      <article>
        <header className="grid gap-8 px-5 py-10 md:grid-cols-[1fr_0.9fr] md:px-10 md:py-14">
          <div>
            <p className="font-ui text-[11px] tracking-[0.28em] text-garnet uppercase">
              {studio.gloss}
            </p>
            <h1 className="mt-3 font-display text-5xl leading-none md:text-7xl">{studio.name}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/75">{studio.summary}</p>
            {studio.url ? (
              <a
                href={studio.url}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex h-11 items-center rounded-full bg-ink px-5 font-ui text-sm text-paper"
              >
                {studio.urlLabel}
              </a>
            ) : null}
          </div>
          {studio.stills[0] ? (
            <StillFrame id={studio.stills[0]} priority />
          ) : studio.cover ? (
            <figure>
              <div className="relative aspect-[3/4] overflow-hidden bg-ink">
                <Image src={getStill(studio.cover).src} alt={getStill(studio.cover).alt} fill className="object-cover" sizes="40vw" />
              </div>
              <figcaption className="mt-3 text-sm leading-relaxed text-ink/70">{studio.coverNote}</figcaption>
            </figure>
          ) : null}
        </header>

        {preview ? (
          <section className="border-t border-ink/15 py-8 md:px-10">
            <ShortPreview {...preview} />
          </section>
        ) : null}

        {embeds.length > 0 ? (
          <section className="space-y-6 border-t border-ink/15 px-5 py-8 md:px-10">
            <div>
              <h2 className="font-serif text-3xl">官方频道的公开整段</h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/70">
                只放片商自己的频道，用平台的官方嵌入。不自动播放，不下载文件。嵌入核对失败或下架之后，这里改成说明，不留一个空播放器。
              </p>
            </div>
            {embeds.map((item) => (
              <OfficialEmbedPlayer key={item.id} item={item} />
            ))}
          </section>
        ) : null}

        <div className="grid gap-10 border-t border-ink/15 px-5 py-10 md:grid-cols-[1.2fr_0.8fr] md:px-10">
          <div className="prose-ledger text-base leading-8">
            {studio.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <aside className="space-y-6">
            <dl className="space-y-3 border border-ink/15 p-4">
              {studio.facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="font-ui text-[11px] tracking-[0.16em] text-gold uppercase">{fact.label}</dt>
                  <dd className="mt-1 text-sm leading-relaxed">{fact.value}</dd>
                </div>
              ))}
            </dl>
            <div>
              <p className="font-ui text-[11px] tracking-[0.16em] text-garnet uppercase">不写进画面的</p>
              <ul className="mt-2 space-y-2 text-sm leading-relaxed text-ink/75">
                {studio.limits.map((limit) => (
                  <li key={limit}>{limit}</li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        {studio.stills.length > 1 ? (
          <section className="grid gap-6 px-5 pb-10 sm:grid-cols-2 lg:grid-cols-3 md:px-10">
            {studio.stills.slice(1).map((id) => (
              <StillFrame key={id} id={id} />
            ))}
          </section>
        ) : null}

        <section className="border-t border-ink/15 px-5 py-8 md:px-10">
          <div className="flex flex-wrap gap-3">
            {studio.terms.map((slug) => {
              const term = getTerm(slug);
              if (!term) return null;
              return (
                <Link key={slug} href={`/glossary/${slug}`} className="rounded-full border border-ink/20 px-3 py-1.5 font-ui text-xs">
                  {term.title}
                </Link>
              );
            })}
          </div>
          <ul className="mt-6 space-y-2 text-sm">
            {studio.sources.map((source) => (
              <li key={source.href}>
                <a href={source.href} target="_blank" rel="noreferrer" className="underline decoration-ink/30">
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </main>
  );
}
