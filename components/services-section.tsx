import { SkillVisual } from "@/components/skill-visual"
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
              用结构图和真实工程对象说明能力边界，从页面与跨端体验，到后端数据、AI Agent 和线上稳定性。
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-2">
            {skills.map((skill, index) => (
              <article
                key={skill.title}
                className="group overflow-hidden rounded-[30px] border-[3px] border-[#0d277c] bg-white shadow-[5px_5px_0px_0px_rgba(13,39,124,0.14)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[9px_9px_0px_0px_rgba(13,39,124,1)]"
              >
                <div className={`${skill.accent} border-b-[3px] border-[#0d277c]`}>
                  <SkillVisual variant={skill.visual} />
                </div>
                <div className="p-6 md:p-8">
                  <div className="mb-4 flex items-center justify-between gap-4">
                    <h3 className="text-xl font-bold text-[#0d277c] md:text-2xl">{skill.title}</h3>
                    <span className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full ${skill.accent} border-2 border-[#0d277c] text-sm font-bold text-white`}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="text-base font-medium leading-relaxed text-gray-600 md:text-lg">{skill.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
