export function ShortPreview({
  src,
  poster,
  title,
  caption,
  sourceUrl,
  sourceLabel,
}: {
  src: string;
  poster: string;
  title: string;
  caption: string;
  sourceUrl: string;
  sourceLabel: string;
}) {
  return (
    <figure className="border border-ink/15 bg-ink text-paper">
      <video
        controls
        preload="none"
        playsInline
        poster={poster}
        width={1920}
        height={1080}
        className="aspect-video h-auto w-full bg-ink object-cover"
      >
        <source src={src} type="video/mp4" />
      </video>
      <figcaption className="space-y-2 px-4 py-4">
        <p className="font-ui text-[11px] tracking-[0.22em] text-blush uppercase">短预告</p>
        <p className="font-serif text-2xl">{title}</p>
        <p className="text-sm leading-relaxed text-paper/80">{caption}</p>
        <a href={sourceUrl} target="_blank" rel="noreferrer" className="inline-block text-sm underline decoration-paper/40">
          {sourceLabel}
        </a>
      </figcaption>
    </figure>
  );
}
