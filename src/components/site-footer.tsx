import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-ink/15 px-5 py-10 md:px-10">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <p className="font-display text-2xl text-ink">丝缕图志</p>
          <p className="mt-2 text-sm leading-relaxed text-ink/70">
            独立阅读界面，不是 OnlyTease、OT Publishing 或任何被写到的棚社、画报的官方产品。照片版权属于拍摄者与出版者。水印保留，链接回到公开来源。没有可播放的视频。
          </p>
        </div>
        <div className="flex gap-5 font-ui text-xs tracking-[0.16em] uppercase">
          <Link href="/colophon" className="hover:text-garnet">
            来源
          </Link>
          <Link href="/downblouse" className="hover:text-garnet">
            边界
          </Link>
          <Link href="/people" className="hover:text-garnet">
            人物
          </Link>
        </div>
      </div>
    </footer>
  );
}
