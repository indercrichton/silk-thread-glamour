"use client";

export function AgeGate() {
  return (
    <>
      <div className="age-gate">
        <div className="mx-auto flex min-h-dvh w-full max-w-xl items-center px-5 py-10">
          <div className="w-full rounded-sm bg-ink/88 px-6 py-8 shadow-2xl">
            <p className="font-ui text-[11px] tracking-[0.32em] text-paper uppercase">
              Sheer Ledger · 丝缕图志
            </p>
            <p className="mt-5 font-display text-7xl leading-none text-paper md:text-8xl">21</p>
            <h1 className="mt-3 font-serif text-3xl leading-snug text-paper md:text-4xl">
              这本图志只写给年满二十一岁的读者。
            </h1>
            <p className="mt-4 text-base leading-relaxed text-paper/90">
              进来之后是职业棚拍的魅力与轻挑：已预约的成年模特、布好的灯、留在身上的衣服，以及能核到年龄的公开宣传照。没有可播放的视频。没有偷拍，没有隐蔽镜头。无法确认年满二十一岁的人不会出现。
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                className="h-12 rounded-full bg-paper px-6 font-ui text-sm tracking-wide text-ink"
                onClick={() => {
                  localStorage.setItem("sheer-ledger-21", "yes");
                  document.documentElement.dataset.age = "yes";
                }}
              >
                我已满二十一岁，进入
              </button>
              <button
                type="button"
                className="h-12 rounded-full border border-paper bg-ink px-6 font-ui text-sm tracking-wide text-paper"
                onClick={() => {
                  localStorage.removeItem("sheer-ledger-21");
                  document.documentElement.dataset.age = "no";
                }}
              >
                离开
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="age-leave">
        <div className="mx-auto flex min-h-dvh max-w-lg flex-col justify-center px-6">
          <p className="font-serif text-4xl text-ink">已关闭。</p>
          <p className="mt-4 leading-relaxed text-ink/70">
            年龄没有确认，图志就不打开。
          </p>
          <button
            type="button"
            className="mt-8 h-11 w-fit rounded-full border border-ink/30 px-5 font-ui text-sm"
            onClick={() => {
              delete document.documentElement.dataset.age;
            }}
          >
            返回年龄确认
          </button>
        </div>
      </div>
    </>
  );
}
