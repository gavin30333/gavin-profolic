import { FileText } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ExperienceSection() {
  const experiences = [
    {
      period: "2026.03 - 至今",
      company: "京东科技集团",
      role: "软件开发（全栈） · 消费金融研发部",
      description:
        "负责京东金融 App 借钱平台核心业务全链路开发，覆盖现金贷、信用卡借款等核心产品；支撑千万级 DAU 产品稳定运行，主导开发信用卡页面 SDK、车抵贷 SDK，并基于 SDD 规约编程体系沉淀 5+ 业务 Skill。",
      color: "bg-[#00a0e2]",
    },
    {
      period: "2025.12 - 2026.03",
      company: "影石创新股份有限公司",
      role: "前端开发 · 效率产品部",
      description:
        "负责内部基于飞书平台的自研提效工具开发，参与 Flipped、内部员工商城、客服聆析系统等自研应用；独立开发海报助手等 2 个从 0 到 1 业务提效工具，深度开发日活 1w+、UV 4k+ 的 Flipped，并基于 Sentry 开发通用异常上报插件。",
      color: "bg-[#ad4422]",
    },
    {
      period: "2025.10 - 2025.12",
      company: "科大讯飞股份有限公司",
      role: "前端开发 · 运营商事业部 AI 云平台项目组",
      description:
        "全程跟进 AI 平台项目需求评审、开发、测试、上线链路；独立完成部分组件开发，负责跨端适配、权限控制、MCP 广场搭建等核心业务。主导通用组件库二次开发，参与权限管理 30+ 接口联调，开发 9+ 工具方法类。",
      color: "bg-[#0d277c]",
    },
  ]

  return (
    <section id="experience" className="bg-[#0d277c] py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-[0.82fr_1.18fr] gap-12 items-start">
          <div className="text-white pt-0 md:pt-12 md:sticky md:top-12 self-start">
            <h2 className="text-3xl md:text-4xl lg:text-6xl font-bold mb-6 md:mb-8 leading-[1.3]">
              实习 <span className="bg-[#00a0e2] text-white px-3 py-1 inline-block">经历</span>
            </h2>
            <p className="text-gray-300 mb-8 md:mb-10 leading-relaxed text-base md:text-lg">
              三段经历分别覆盖 AI 平台、影像社交产品和金融核心链路，让我更熟悉真实业务从需求到上线的节奏。
            </p>
            <Button asChild className="bg-white text-[#0d277c] hover:bg-gray-100 rounded-lg py-5 px-8 md:py-[22px] md:px-[62px] text-base md:text-lg font-semibold h-auto w-full sm:w-auto sm:min-w-[240px]">
              <a href="mailto:18033082459@163.com">
                <FileText className="w-5 h-5" />
                联系获取简历
              </a>
            </Button>
          </div>

          <div className="space-y-6">
            {experiences.map((exp) => (
              <article key={exp.company} className="bg-white border-4 border-[#00a0e2] rounded-3xl overflow-hidden">
                <div className="flex items-start justify-between gap-4 p-6 md:p-8">
                  <div>
                    <div className="text-base md:text-[20px] leading-tight md:leading-[30px] font-bold text-[#ad4422] mb-2">
                      {exp.period}
                    </div>
                    <h3 className="text-xl md:text-[30px] leading-tight md:leading-[40px] font-bold text-[#0d277c] mb-2">
                      {exp.company}
                    </h3>
                    <div className="text-[#0d277c] font-bold text-sm md:text-base">{exp.role}</div>
                  </div>
                  <div className={`${exp.color} w-14 h-14 border-[3px] border-[#0d277c] rounded-full flex-shrink-0 shadow-[4px_4px_0px_0px_rgba(13,39,124,1)]`}></div>
                </div>
                <div className="border-t-[3px] border-[#00a0e2]"></div>
                <p className="p-6 md:p-8 text-gray-600 text-base md:text-[19px] leading-relaxed md:leading-[32px] font-medium">
                  {exp.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
