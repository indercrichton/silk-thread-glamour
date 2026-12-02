export function AngleDiagram() {
  return (
    <figure className="border border-ink/15 bg-white/40 p-4 md:p-6">
      <svg viewBox="0 0 640 420" role="img" className="h-auto w-full">
        <title>职业下视领口的机位示意图</title>
        <rect width="640" height="420" fill="#f7f1e6" />
        <rect x="36" y="48" width="360" height="320" fill="#efe4d2" stroke="#1b1612" strokeOpacity="0.25" />
        <text x="48" y="74" fill="#7c3040" fontSize="13" fontFamily="Outfit, sans-serif">
          棚
        </text>
        <rect x="70" y="96" width="54" height="36" fill="#1c3d34" />
        <text x="132" y="118" fill="#1b1612" fontSize="13" fontFamily="Outfit, sans-serif">
          柔光箱
        </text>
        <path d="M78 132 L150 210 L210 168" fill="none" stroke="#1c3d34" strokeOpacity="0.35" />
        <path d="M250 150 h70 l18 28 h-106 z" fill="#7c3040" />
        <path d="M262 178 h46 l8 70 h-62 z" fill="#1b1612" opacity="0.85" />
        <text x="250" y="276" fill="#1b1612" fontSize="13" fontFamily="Outfit, sans-serif">
          上衣仍穿着
        </text>
        <circle cx="470" cy="78" r="16" fill="none" stroke="#1b1612" strokeWidth="2" />
        <path d="M470 94 v18" stroke="#1b1612" strokeWidth="2" />
        <text x="494" y="84" fill="#1b1612" fontSize="13" fontFamily="Outfit, sans-serif">
          机位在领口上方
        </text>
        <path d="M470 112 L292 168 L332 188 Z" fill="#9c7844" opacity="0.28" />
        <text x="392" y="210" fill="#7c3040" fontSize="13" fontFamily="Outfit, sans-serif">
          只看约定的范围
        </text>
        <rect x="36" y="336" width="568" height="52" fill="#1b1612" />
        <text x="52" y="368" fill="#f3ecdf" fontSize="14" fontFamily="Outfit, sans-serif">
          不在此列：街拍、隐蔽镜头、裙底、未告知的人
        </text>
      </svg>
      <figcaption className="mt-3 text-sm leading-relaxed text-ink/70">
        示意图是本站画的，不是某套官方照片的复刻。它只标出机位、仍穿着的上衣和棚灯。
      </figcaption>
    </figure>
  );
}
