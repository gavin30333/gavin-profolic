import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { ProjectVisual } from "@/components/project-visual"
import { projects } from "@/lib/content"

export function PortfolioSection() {
  return (
    <section id="portfolio" className="container mx-auto scroll-mt-8 px-4 py-16 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl lg:text-5xl">
            项目 <span className="inline-block bg-[#ad4422] px-3 py-1 text-white">作品</span>
          </h2>
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-gray-600 md:text-lg">
            保留真实业务摘要与量化结果，用项目专属结构图展示技术链路。点击任意项目卡可查看完整详情。
          </p>
        </div>

        <div className="space-y-9">
          {projects.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              aria-label={`查看${project.title}详情`}
              className="group grid overflow-hidden rounded-[30px] border-[3px] border-[#0d277c] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[9px_9px_0px_0px_rgba(13,39,124,1)] focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#ad4422] md:grid-cols-[1.08fr_0.92fr]"
            >
              <div className="flex flex-col justify-center p-7 md:p-11 lg:p-12">
                <div className="mb-5 flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-[#0d277c] px-4 py-1.5 text-xs font-bold text-white">{project.tag}</span>
                  {project.metrics.slice(0, 2).map((metric) => (
                    <span key={metric} className="rounded-full border-2 border-[#00a0e2] bg-[#effaff] px-3 py-1 text-xs font-bold text-[#0d277c]">
                      {metric}
                    </span>
                  ))}
                </div>

                <h3 className="mb-4 text-2xl font-bold leading-tight text-[#0d277c] transition-colors group-hover:text-[#ad4422] md:text-[34px] md:leading-[44px]">
                  {project.title}
                </h3>
                <p className="text-base font-medium leading-relaxed text-gray-600 md:text-lg">{project.summary}</p>

                <ul className="mt-6 space-y-3">
                  {project.highlights.slice(0, 2).map((point) => (
                    <li key={point} className="flex gap-3 text-sm font-medium leading-relaxed text-gray-600 md:text-base">
                      <span className="mt-2 h-2.5 w-2.5 flex-shrink-0 rounded-full border-2 border-[#0d277c] bg-[#00a0e2]" />
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap gap-2">
                  {project.stack.slice(0, 5).map((item) => (
                    <span key={item} className="rounded-lg border-2 border-[#0d277c]/20 bg-[#f7f9f8] px-3 py-1 text-xs font-bold text-[#0d277c]">
                      {item}
                    </span>
                  ))}
                </div>

                <span className="mt-7 flex items-center gap-2 text-sm font-bold text-[#ad4422] transition-all group-hover:gap-3 md:text-base">
                  查看项目详情
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>

              <div className={`${project.theme} relative min-h-[380px] overflow-hidden border-t-[3px] border-[#0d277c] md:min-h-[520px] md:border-l-[3px] md:border-t-0`}>
                <ProjectVisual variant={project.visual} />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
