import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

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
            不只展示页面实现，也展示业务闭环、工程策略和可量化优化结果。点击任意项目卡可查看完整摘要。
          </p>
        </div>

        <div className="space-y-8">
          {projects.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              aria-label={`查看${project.title}详情`}
              className="group grid overflow-hidden rounded-[28px] border-[3px] border-[#0d277c] bg-white transition-all hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_rgba(13,39,124,1)] focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#ad4422] md:grid-cols-[0.9fr_1.1fr]"
            >
              <div className={`${project.theme} flex min-h-[320px] flex-col justify-between p-8 text-white md:p-12`}>
                <div>
                  <span className="mb-6 inline-block rounded-full bg-white px-4 py-1.5 text-xs font-bold text-[#0d277c]">
                    {project.tag}
                  </span>
                  <h3 className="mb-5 text-2xl font-bold leading-tight transition-opacity group-hover:opacity-80 md:text-[36px]">
                    {project.title}
                  </h3>
                  <p className="text-base font-medium leading-relaxed text-white/85 md:text-lg">{project.summary}</p>
                </div>
                <div className="mt-8 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <span key={item} className="rounded-lg border-2 border-white/80 px-3 py-1 text-sm font-bold">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col justify-center bg-white p-8 md:p-12">
                <ul className="mb-8 space-y-4">
                  {project.highlights.slice(0, 3).map((point) => (
                    <li key={point} className="flex gap-3 text-base font-medium leading-relaxed text-gray-600 md:text-lg">
                      <span className="mt-2 h-3 w-3 flex-shrink-0 rounded-full border-2 border-[#0d277c] bg-[#00a0e2]" />
                      {point}
                    </li>
                  ))}
                </ul>
                <span className="flex items-center gap-2 text-sm font-semibold text-[#0d277c] transition-all group-hover:gap-3 md:text-base">
                  查看项目详情
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
