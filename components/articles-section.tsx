export function ArticlesSection() {
  const wins = [
    {
      label: "Offer",
      title: "携程前端训练营 AI 全栈直通 Offer",
      detail: "完成酒店预订平台，从移动端到管理端再到后端接口形成完整闭环。",
      color: "bg-white",
    },
    {
      label: "Impact",
      title: "Flipped 日活 1w+，UV 4k+",
      detail: "参与沉浸式社交平台深度开发，处理视频通话、历史会话、举报、弱网重连和移动端兼容。",
      color: "bg-[#ad4422] text-white",
    },
    {
      label: "Performance",
      title: "FCP 从 2s 优化到 0.69s",
      detail: "通过图片懒加载、虚拟列表、防抖搜索和工具函数重构，减少 35% 内存占比。",
      color: "bg-white",
    },
    {
      label: "Awards",
      title: "数学建模与奖学金",
      detail: "美国大学生数学建模 H 奖、Mathercup 全国一等奖、国家励志奖学金、校二等奖学金、泰迪杯全国二等奖。",
      color: "bg-[#00a0e2] text-white",
    },
  ]

  return (
    <section className="container mx-auto px-4 py-16 md:py-24">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0d277c]">
            个人 <span className="bg-[#ad4422] text-white px-3 py-1 inline-block">成就</span>
          </h2>
          <p className="text-gray-600 text-base md:text-lg max-w-xl leading-relaxed">
            用可量化结果说明交付能力，用持续学习说明成长斜率。
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {wins.map((win) => (
            <article
              key={win.title}
              className={`${win.color} border-[3px] border-[#0d277c] rounded-3xl p-8 min-h-[250px] hover:shadow-[8px_8px_0px_0px_rgba(13,39,124,1)] transition-all duration-300`}
            >
              <div className={`text-sm font-bold mb-4 ${win.color === "bg-white" ? "text-[#ad4422]" : "text-white/75"}`}>
                {win.label}
              </div>
              <h3 className="text-2xl md:text-3xl font-bold mb-4 leading-tight">{win.title}</h3>
              <p className={`text-base md:text-lg leading-relaxed font-medium ${win.color === "bg-white" ? "text-gray-600" : "text-white/85"}`}>
                {win.detail}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
