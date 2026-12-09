import Link from "next/link"
import { ArrowRight, FileText } from "lucide-react"

import { Button } from "@/components/ui/button"
import { experiences } from "@/lib/content"

export function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-8 bg-[#0d277c] py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto grid max-w-7xl items-start gap-12 md:grid-cols-[0.82fr_1.18fr]">
          <div className="self-start pt-0 text-white md:sticky md:top-12 md:pt-12">
            <h2 className="mb-6 text-3xl font-bold leading-[1.3] md:mb-8 md:text-4xl lg:text-6xl">
              实习 <span className="inline-block bg-[#00a0e2] px-3 py-1 text-white">经历</span>
            </h2>
            <p className="mb-8 text-base leading-relaxed text-gray-300 md:mb-10 md:text-lg">
              三段实习覆盖 RWA 与 AI Agent、影像社交和 AI 云平台，持续参与真实业务从需求到上线的完整链路。
            </p>
            <Button
              asChild
              className="h-auto w-full rounded-lg bg-white px-8 py-5 text-base font-semibold text-[#0d277c] hover:bg-gray-100 sm:w-auto sm:min-w-[240px] md:px-[62px] md:py-[22px] md:text-lg"
            >
              <a href="mailto:18033082459@163.com">
                <FileText className="h-5 w-5" />
                联系获取简历
              </a>
            </Button>
          </div>

          <div className="space-y-6">
            {experiences.map((experience) => (
              <Link
                key={experience.slug}
                href={`/experience/${experience.slug}`}
                className="group block overflow-hidden rounded-3xl border-4 border-[#00a0e2] bg-white transition-transform hover:-translate-y-1 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#00a0e2]"
              >
                <div className="flex items-start justify-between gap-4 p-6 md:p-8">
                  <div>
                    <div className="mb-2 text-base font-bold leading-tight text-[#ad4422] md:text-[20px] md:leading-[30px]">
                      {experience.period}
                    </div>
                    <h3 className="mb-2 text-xl font-bold leading-tight text-[#0d277c] md:text-[30px] md:leading-[40px]">
                      {experience.company}
                    </h3>
                    <div className="text-sm font-bold text-[#0d277c] md:text-base">{experience.role}</div>
                  </div>
                  <div
                    className={`${experience.color} h-14 w-14 flex-shrink-0 rounded-full border-[3px] border-[#0d277c] shadow-[4px_4px_0px_0px_rgba(13,39,124,1)]`}
                  />
                </div>

                <div className="border-t-[3px] border-[#00a0e2]" />

                <div className="p-6 md:p-8">
                  <p className="text-base font-medium leading-relaxed text-gray-600 md:text-[19px] md:leading-[32px]">
                    {experience.summary}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {experience.projects.map((project) => (
                      <span
                        key={project.id}
                        className="rounded-full border-2 border-[#0d277c] bg-[#f7f9f8] px-3 py-1 text-xs font-bold text-[#0d277c] md:text-sm"
                      >
                        {project.title}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-[#0d277c] transition-all group-hover:gap-3 md:text-base">
                    查看经历详情
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
