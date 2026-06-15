import Image from "next/image";

const recoveryCards = [
  {
    title: "先找回节奏",
    body: "打开日历，确认今天只需要先完成一件最小的事。",
    accent: "bg-sky-100 text-sky-700",
  },
  {
    title: "允许低电量",
    body: "假期结束第二天，不用假装已经满血复活。",
    accent: "bg-emerald-100 text-emerald-700",
  },
  {
    title: "做小一点",
    body: "把任务拆成 15 分钟能开始的版本，先动起来就好。",
    accent: "bg-amber-100 text-amber-700",
  },
];

const softTasks = ["喝口水", "回两条消息", "整理桌面", "写下第一步"];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f7fbf8] text-[#1f2f2d]">
      <section className="relative isolate flex min-h-screen items-center px-5 py-10 sm:px-8 lg:px-12">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(187,224,216,0.62),_transparent_34%),linear-gradient(135deg,_#fffaf0_0%,_#f3fbff_48%,_#eef9ef_100%)]" />
        <div className="absolute left-8 top-8 -z-10 h-28 w-28 rounded-full bg-white/60 blur-3xl" />
        <div className="absolute bottom-10 right-10 -z-10 h-40 w-40 rounded-full bg-[#cbe9df]/50 blur-3xl" />

        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="flex flex-col gap-8">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/80 bg-white/70 px-4 py-2 text-sm text-[#59706c] shadow-sm backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              假期后第二天 · 低速巡航中
            </div>

            <div className="space-y-5">
              <h1 className="max-w-3xl text-5xl font-semibold tracking-normal text-[#1d3632] sm:text-6xl lg:text-7xl">
                今天先慢慢来
              </h1>
              <p className="max-w-2xl text-xl leading-9 text-[#526b66] sm:text-2xl">
                假期结束第二天，能打开电脑已经很了不起了。先喝口水，
                回几条消息，把待办拆小一点。
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-[0.8fr_1.2fr]">
              <div className="rounded-lg border border-white/80 bg-white/75 p-5 shadow-[0_18px_60px_rgba(64,114,103,0.12)] backdrop-blur">
                <p className="text-sm text-[#6b817d]">今日能量</p>
                <div className="mt-3 flex items-end gap-2">
                  <span className="text-5xl font-semibold text-[#264a45]">42</span>
                  <span className="pb-2 text-xl text-[#718782]">%</span>
                </div>
                <div className="mt-5 h-3 overflow-hidden rounded-full bg-[#e3efeb]">
                  <div className="h-full w-[42%] rounded-full bg-[#8bd1bd]" />
                </div>
                <p className="mt-3 text-sm text-[#6b817d]">正在后台缓慢加载。</p>
              </div>

              <div className="rounded-lg border border-white/80 bg-white/75 p-5 shadow-[0_18px_60px_rgba(64,114,103,0.12)] backdrop-blur">
                <p className="text-sm text-[#6b817d]">建议动作</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {softTasks.map((task) => (
                    <span
                      key={task}
                      className="rounded-full bg-[#edf7f2] px-3 py-2 text-sm text-[#3d625b]"
                    >
                      {task}
                    </span>
                  ))}
                </div>
                <p className="mt-5 text-lg font-medium text-[#2c4a45]">
                  不用立刻高效，先温柔启动。
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-lg border border-white/80 bg-white/80 p-3 shadow-[0_28px_90px_rgba(57,97,88,0.18)]">
              <Image
                src="/slow-return-hero.png"
                alt="阳光桌面上有笔记本电脑、热饮、绿植和写着恢复中的便签"
                width={1680}
                height={959}
                priority
                className="h-auto w-full rounded-md object-cover"
              />
            </div>
            <div className="absolute -bottom-6 left-5 rounded-lg border border-white/90 bg-white/85 px-5 py-4 shadow-[0_18px_50px_rgba(57,97,88,0.16)] backdrop-blur">
              <p className="text-sm text-[#6b817d]">工作模式</p>
              <p className="mt-1 text-2xl font-semibold text-[#274943]">低速巡航</p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 pb-14 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
          {recoveryCards.map((card, index) => (
            <article
              key={card.title}
              className="rounded-lg border border-white/80 bg-white/70 p-6 shadow-sm backdrop-blur"
            >
              <span
                className={`inline-flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold ${card.accent}`}
              >
                {index + 1}
              </span>
              <h2 className="mt-5 text-xl font-semibold text-[#284b45]">
                {card.title}
              </h2>
              <p className="mt-3 leading-7 text-[#5d736f]">{card.body}</p>
            </article>
          ))}
        </div>
        <p className="mx-auto mt-10 max-w-7xl text-center text-sm text-[#708682]">
          系统提示：您的工作热情正在后台缓慢加载。
        </p>
      </section>
    </main>
  );
}
