import { skills } from "@/lib/content"

export function ServicesSection() {
  return (
    <section id="skills" className="scroll-mt-8 bg-white py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center md:mb-16">
            <h2 className="mb-4 text-4xl font-bold md:text-[52px] md:leading-[60px]">
              能力 <span className="inline-block bg-[#ad4422] px-3 py-1 text-white">结构</span>
            </h2>
            <p className="mx-auto max-w-2xl text-base font-medium leading-relaxed text-gray-600 md:text-lg md:leading-[30px]">
              从页面与跨端体验，到后端数据、AI Agent 和线上稳定性，能力组合服务于真实产品交付。
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {skills.map((skill, index) => (
              <article
                key={skill.title}
                className="rounded-2xl border-[3px] border-[#0d277c] bg-white p-6 shadow-[4px_4px_0px_0px_rgba(13,39,124,0.18)] transition-transform hover:-translate-y-1 md:p-8"
              >
                <div className="mb-5 flex items-center justify-between gap-4">
                  <h3 className="text-xl font-bold text-[#0d277c] md:text-2xl">{skill.title}</h3>
                  <span
                    className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full ${skill.accent} text-sm font-bold text-white`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="text-base font-medium leading-relaxed text-gray-600 md:text-lg">{skill.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
