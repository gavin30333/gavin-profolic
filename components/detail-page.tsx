import Link from "next/link"
import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays } from "lucide-react"

import type { DetailSection } from "@/lib/content"

type Relation = {
  href: string
  label: string
  description?: string
}

type DetailPageProps = {
  backHref: string
  backLabel: string
  eyebrow: string
  title: string
  description: string
  period?: string
  stack?: string[]
  sections: DetailSection[]
  relation?: Relation
}

export function DetailPage({
  backHref,
  backLabel,
  eyebrow,
  title,
  description,
  period,
  stack,
  sections,
  relation,
}: DetailPageProps) {
  return (
    <main className="min-h-screen bg-[#f7f9f8]">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <Link
          href={backHref}
          className="inline-flex items-center gap-2 rounded-full border-2 border-[#0d277c] bg-white px-4 py-2 text-sm font-bold text-[#0d277c] transition-transform hover:-translate-x-1"
        >
          <ArrowLeft className="h-4 w-4" />
          {backLabel}
        </Link>

        <article className="mx-auto mt-8 max-w-5xl overflow-hidden rounded-[32px] border-4 border-[#0d277c] bg-white shadow-[10px_10px_0px_0px_rgba(13,39,124,1)]">
          <header className="bg-[#0d277c] p-7 text-white md:p-12">
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-[#00a0e2] px-4 py-1.5 text-sm font-bold text-white">
                {eyebrow}
              </span>
              {period ? (
                <span className="inline-flex items-center gap-2 rounded-full border border-white/40 px-4 py-1.5 text-sm font-bold text-white/85">
                  <CalendarDays className="h-4 w-4" />
                  {period}
                </span>
              ) : null}
            </div>

            <h1 className="max-w-4xl text-3xl font-bold leading-tight md:text-5xl lg:text-6xl">{title}</h1>
            <p className="mt-6 max-w-4xl text-base font-medium leading-relaxed text-white/85 md:text-xl md:leading-8">
              {description}
            </p>

            {stack?.length ? (
              <div className="mt-8 flex flex-wrap gap-2">
                {stack.map((item) => (
                  <span key={item} className="rounded-lg border-2 border-white/70 px-3 py-1.5 text-sm font-bold">
                    {item}
                  </span>
                ))}
              </div>
            ) : null}
          </header>

          <div className="space-y-8 p-6 md:p-12">
            {sections.map((section, index) => (
              <section
                key={section.id ?? `${section.title}-${index}`}
                id={section.id}
                className="scroll-mt-8 rounded-3xl border-[3px] border-[#0d277c] bg-[#f7f9f8] p-6 md:p-8"
              >
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-[#00a0e2] text-sm font-bold text-white">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2 className="text-2xl font-bold text-[#0d277c] md:text-3xl">{section.title}</h2>
                </div>
                {section.body ? (
                  <p className="text-base font-medium leading-relaxed text-gray-600 md:text-lg">{section.body}</p>
                ) : null}
                {section.bullets?.length ? (
                  <ul className="mt-5 space-y-3">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-3 text-base font-medium leading-relaxed text-gray-600 md:text-lg">
                        <span className="mt-2.5 h-3 w-3 flex-shrink-0 rounded-full border-2 border-[#0d277c] bg-[#00a0e2]" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}

            <section className="rounded-3xl border-[3px] border-dashed border-[#ad4422] bg-white p-6 md:p-8">
              <h2 className="text-2xl font-bold text-[#0d277c]">更多内容持续补充</h2>
              <p className="mt-3 text-base font-medium leading-relaxed text-gray-600">
                后续会继续补充项目架构、关键页面、技术难点、问题复盘和演示链接。
              </p>
            </section>

            {relation ? (
              <Link
                href={relation.href}
                className="group flex flex-col justify-between gap-4 rounded-3xl bg-[#00a0e2] p-6 text-white transition-transform hover:-translate-y-1 md:flex-row md:items-center md:p-8"
              >
                <div>
                  <div className="text-sm font-bold text-white/75">相关经历</div>
                  <div className="mt-1 text-xl font-bold md:text-2xl">{relation.label}</div>
                  {relation.description ? <p className="mt-2 text-white/85">{relation.description}</p> : null}
                </div>
                <ArrowUpRight className="h-8 w-8 flex-shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            ) : null}

            <div className="flex justify-center pt-2">
              <Link
                href={backHref}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0d277c] px-6 py-4 text-base font-bold text-white transition-colors hover:bg-[#0a2266]"
              >
                返回并查看其他内容
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </article>
      </div>
    </main>
  )
}
