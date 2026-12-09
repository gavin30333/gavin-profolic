import Image from "next/image"

import { education, profile } from "@/lib/content"

export function AboutSection() {
  return (
    <section id="about" className="container mx-auto scroll-mt-8 px-4 py-16 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
        <div className="flex justify-center">
          <div className="relative aspect-square w-full max-w-lg overflow-hidden rounded-full border-[4px] border-[#0d277c] bg-[#00a0e2] shadow-[-8px_8px_0px_0px_rgba(13,39,124,1)]">
            <Image
              src="/images/me.png"
              alt={`${profile.name}的照片`}
              fill
              sizes="(min-width: 1024px) 512px, 100vw"
              className="scale-[1.12] object-cover object-[50%_42%]"
            />
          </div>
        </div>

        <div className="space-y-8">
          <div>
            <h2 className="mb-4 text-3xl font-bold md:text-4xl lg:text-5xl">
              个人 <span className="inline-block bg-[#00a0e2] px-3 py-1 text-white">介绍</span>
            </h2>
            <div className="space-y-4 text-base leading-relaxed text-gray-600 md:text-lg">
              <p>{profile.intro[1]}</p>
              <p>
                从管理学转入计算机方向，通过课程、项目和连续实习补齐基础。主修数据结构、操作系统 XV6、计算机组成原理、
                计算机网络、Java、C++、数据库系统、机器学习和设计模式。
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {education.map(([label, value]) => (
              <div
                key={label}
                className="rounded-2xl border-[3px] border-[#0d277c] bg-white p-5 shadow-[4px_4px_0px_0px_rgba(13,39,124,0.18)]"
              >
                <div className="mb-1 text-sm font-bold text-[#ad4422]">{label}</div>
                <div className="text-lg font-bold text-[#0d277c] md:text-xl">{value}</div>
              </div>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border-[3px] border-[#0d277c] bg-[#0d277c] p-6 text-white">
              <h3 className="mb-2 text-xl font-bold">竞赛与奖学金</h3>
              <p className="leading-relaxed text-white/85">
                2025 美国大学生数学建模竞赛 H 奖、Mathercup 全国一等奖、国家励志奖学金、校二等奖学金、泰迪杯全国二等奖。
              </p>
            </div>
            <div className="rounded-2xl border-[3px] border-[#0d277c] bg-[#f7f9f8] p-6">
              <h3 className="mb-2 text-xl font-bold text-[#0d277c]">学习方式</h3>
              <p className="leading-relaxed text-gray-600">
                先明确目标，再持续补课，用真实项目、线上业务和技术复盘检验学习效果。
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
