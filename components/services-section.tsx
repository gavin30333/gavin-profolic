export function ServicesSection() {
  const skills = [
    {
      title: "前端工程",
      description: "熟悉 HTML、CSS、JavaScript/ES6、TypeScript，掌握 React、Vue3、Umi、Pinia、Vite、Webpack 等前端开发与工程化能力。",
    },
    {
      title: "跨端与体验",
      description: "实践过 Taro 跨端框架、飞书环境移动端开发、弱网重试、骨架屏、图片预加载、虚拟列表和滚动性能优化。",
    },
    {
      title: "全栈链路",
      description: "掌握 Spring Boot、MyBatis-Plus、MySQL、Redis、Docker、Nginx，能独立完成后端接口、数据库设计和部署链路。",
    },
    {
      title: "AI 工程实践",
      description: "熟悉 Prompt 工程、Cursor、Claude Code、MCP、Skill、SDD 规约编程，能把 AI 工具融入需求拆解和开发提效。",
    },
    {
      title: "质量与监控",
      description: "实践过权限控制、异常捕获、错误处理、Sentry 上报、降级兜底、缓存策略和线上稳定性保障。",
    },
    {
      title: "产品协作",
      description: "经历需求评审、开发、测试、上线全链路，能和产品、设计、后端、测试协作推进真实业务落地。",
    },
  ]

  return (
    <section id="skills" className="bg-white py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-4xl md:text-[52px] md:leading-[60px] font-bold mb-4">
              能力 <span className="bg-[#ad4422] text-white px-3 py-1 inline-block">结构</span>
            </h2>
            <p className="text-gray-600 text-base md:text-lg font-medium leading-relaxed md:leading-[30px] max-w-2xl mx-auto">
              从页面开发到业务链路，从跨端体验到 AI 工程化，能力组合服务于真实产品交付。
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill, index) => (
              <div
                key={skill.title}
                className="bg-white border-[3px] border-[#0d277c] rounded-[24px] p-8 min-h-[250px] hover:translate-y-[-4px] hover:shadow-[8px_8px_0px_0px_rgba(13,39,124,1)] transition-all duration-300"
              >
                <div className="w-14 h-14 bg-[#00a0e2] border-[3px] border-[#0d277c] rounded-xl flex items-center justify-center text-white font-bold text-xl mb-6">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <h3 className="text-[26px] leading-[34px] font-bold mb-3 text-[#0d277c]">{skill.title}</h3>
                <p className="text-[17px] leading-[29px] font-medium text-gray-600">{skill.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
