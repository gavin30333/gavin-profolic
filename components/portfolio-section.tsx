import { ArrowRight } from "lucide-react"

export function PortfolioSection() {
  const projects = [
    {
      title: "易宿酒店预订平台",
      tag: "AI 全栈 / 携程训练营",
      theme: "bg-[#0d277c]",
      stack: ["React", "Taro", "Umi", "Express", "Vercel"],
      description:
        "移动端用户链路 + 管理后台 + 后端接口闭环。覆盖城市选择、日期选择、酒店搜索、详情查看、房型选择、预订支付、酒店管理和审核服务。",
      points: ["独立承担数据库设计与后端接口设计", "落地权限控制、异常捕获、弱网重试和降级兜底", "获得携程前端训练营 AI 全栈直通 Offer"],
    },
    {
      title: "ChangGou 畅购电商平台",
      tag: "Vue3 / 性能优化",
      theme: "bg-[#00a0e2]",
      stack: ["Vue3", "TypeScript", "Vite", "Pinia", "Element Plus"],
      description:
        "C 端在线电商平台，功能包括登录校验、首页、商品详情、购物车、支付、订单管理和用户中心。",
      points: ["封装 axios 请求层，统一拦截、错误处理和 404 兜底", "抽象 8+ 冗余组件，后续开发效率提升约 20%", "10w+ 长列表优化后 FCP 从 2s 降到 0.69s"],
    },
    {
      title: "Flipped 沉浸式社交平台",
      tag: "影石创新 / 移动端社交",
      theme: "bg-[#ad4422]",
      stack: ["React", "TypeScript", "Umi", "TRTC SDK", "Less"],
      description:
        "基于 React 与飞书环境的企业内部移动端社交产品，包含随机匹配、马赛克视频通话、表情包、历史会话、举报和月老等模块。",
      points: ["基于 TRTC SDK 实现随聊天进度变化的视频互动", "兼容 iOS、Android 双端交互和多类型消息", "通过 CDN、预加载、懒加载和虚拟列表优化 LCP 约 30%"],
    },
  ]

  return (
    <section id="portfolio" className="container mx-auto px-4 py-16 md:py-24">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            项目 <span className="bg-[#ad4422] text-white px-3 py-1 inline-block">作品</span>
          </h2>
          <p className="text-gray-600 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            这些项目不只展示页面实现，也展示业务闭环、工程策略和可量化优化结果。
          </p>
        </div>

        <div className="space-y-8">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group grid md:grid-cols-[0.9fr_1.1fr] bg-white border-[3px] border-[#0d277c] rounded-[28px] overflow-hidden hover:shadow-[8px_8px_0px_0px_rgba(13,39,124,1)] transition-all"
            >
              <div className={`${project.theme} p-8 md:p-12 text-white flex flex-col justify-between min-h-[320px]`}>
                <div>
                  <span className="inline-block bg-white text-[#0d277c] text-xs font-bold px-4 py-1.5 rounded-full mb-6">
                    {project.tag}
                  </span>
                  <h3 className="text-2xl md:text-[36px] font-bold mb-5 leading-tight">{project.title}</h3>
                  <p className="text-white/85 text-base md:text-lg leading-relaxed font-medium">{project.description}</p>
                </div>
                <div className="flex flex-wrap gap-2 mt-8">
                  {project.stack.map((item) => (
                    <span key={item} className="border-2 border-white/80 rounded-lg px-3 py-1 text-sm font-bold">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-8 md:p-12 flex flex-col justify-center bg-white">
                <ul className="space-y-4 mb-8">
                  {project.points.map((point) => (
                    <li key={point} className="flex gap-3 text-gray-600 text-base md:text-lg leading-relaxed font-medium">
                      <span className="mt-2 w-3 h-3 rounded-full bg-[#00a0e2] border-2 border-[#0d277c] flex-shrink-0"></span>
                      {point}
                    </li>
                  ))}
                </ul>
                <a href="#experience" className="flex items-center gap-2 font-semibold text-[#0d277c] hover:gap-3 transition-all text-sm md:text-base">
                  查看相关经历
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
