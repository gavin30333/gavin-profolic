const wins = [
  {
    label: "Performance",
    title: "RWA 轨迹渲染 LCP 5s → 1.69s",
    detail: "通过虚拟列表、Canvas 自绘报表和视口裁切优化十万级车辆轨迹渲染。",
    color: "bg-white text-[#0d277c]",
    labelColor: "text-[#ad4422]",
  },
  {
    label: "Impact",
    title: "Flipped 日活 1w+，UV 4k+",
    detail: "深度参与沉浸式社交平台，LCP 优化约 30%，代码量下降 20%。",
    color: "bg-[#ad4422] text-white",
    labelColor: "text-white/75",
  },
  {
    label: "Offer",
    title: "携程前端训练营 AI 全栈直通 Offer",
    detail: "完成酒店预订平台，从移动端到管理端再到后端接口形成完整闭环。",
    color: "bg-white text-[#0d277c]",
    labelColor: "text-[#ad4422]",
  },
  {
    label: "Awards",
    title: "数学建模与奖学金",
    detail: "美国大学生数学建模 H 奖、Mathercup 全国一等奖、国家励志奖学金、校二等奖学金、泰迪杯全国二等奖。",
    color: "bg-[#00a0e2] text-white",
    labelColor: "text-white/75",
  },
]

export function ArticlesSection() {
  return (
    <section className="container mx-auto px-4 py-16 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="text-3xl font-bold text-[#0d277c] md:text-4xl lg:text-5xl">
            个人 <span className="inline-block bg-[#ad4422] px-3 py-1 text-white">成就</span>
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-gray-600 md:text-lg">
            用可量化结果说明交付能力，用持续学习说明成长斜率。
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {wins.map((win) => (
            <article
              key={win.title}
              className={`${win.color} min-h-[250px] rounded-3xl border-[3px] border-[#0d277c] p-8 transition-all duration-300 hover:shadow-[8px_8px_0px_0px_rgba(13,39,124,1)]`}
            >
              <div className={`mb-4 text-sm font-bold ${win.labelColor}`}>{win.label}</div>
              <h3 className="mb-4 text-2xl font-bold leading-tight md:text-3xl">{win.title}</h3>
              <p className="text-base font-medium leading-relaxed opacity-80 md:text-lg">{win.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
