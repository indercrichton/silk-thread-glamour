import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StillFrame } from "@/components/still-frame";
import { getStudio } from "@/data/studios";
import { getTerm, terms } from "@/data/terms";

export function generateStaticParams() {
  return terms.map((term) => ({ slug: term.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return { title: getTerm(slug)?.title ?? "词条" };
}

export default async function TermPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const term = getTerm(slug);
  if (!term) notFound();

  return (
    <main>
      <article className="px-5 py-10 md:px-10 md:py-14">
        <p className="font-ui text-[11px] tracking-[0.28em] text-gold uppercase">{term.en}</p>
        <h1 className="mt-3 font-display text-5xl md:text-7xl">{term.title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/75">{term.summary}</p>
        <div className="prose-ledger mt-8 max-w-2xl text-base leading-8">
          {term.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        {term.slug === "downblouse" ? (
          <p className="mt-6">
            <Link href="/downblouse" className="font-ui text-sm text-garnet underline">
              打开这个机位的单独一页
            </Link>
          </p>
        ) : null}
        <div className="mt-8 flex flex-wrap gap-3">
          {term.studios.map((slugName) => {
            const studio = getStudio(slugName);
            if (!studio) return null;
            return (
              <Link key={slugName} href={`/studios/${slugName}`} className="rounded-full border border-ink/20 px-3 py-1.5 font-ui text-xs">
                {studio.name}
              </Link>
            );
          })}
        </div>
        {term.stills.length > 0 ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {term.stills.map((id) => (
              <StillFrame key={id} id={id} />
            ))}
          </div>
        ) : null}
      </article>
    </main>
  );
}
