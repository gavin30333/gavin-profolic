import Image from "next/image"

export function AboutSection() {
  const education = [
    ["学校", "华南师范大学 211"],
    ["专业", "计算机科学与技术 本科"],
    ["成绩", "GPA 3.88 / 5，排名前 5%"],
    ["英语", "CET-6 513"],
  ]

  return (
    <section id="about" className="container mx-auto px-4 py-16 md:py-32">
      <div className="max-w-7xl mx-auto grid md:grid-cols-[0.85fr_1.15fr] gap-12 md:gap-16 items-center">
        <div className="flex justify-center">
          <div className="relative w-full max-w-lg aspect-square border-[4px] border-[#0d277c] rounded-full overflow-hidden bg-[#00a0e2] shadow-[-8px_8px_0px_0px_rgba(13,39,124,1)]">
            <Image src="/images/me.png" alt="陈家源的照片" fill className="object-cover" />
          </div>
        </div>

        <div className="space-y-8">
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              学业 <span className="bg-[#00a0e2] text-white px-3 py-1 inline-block">履历</span>
            </h2>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed">
              我从管理学转入计算机方向，随后用课程、项目和实习把基础补齐。主修数据结构、操作系统 XV6、计算机组成原理、计算机网络、Java、C++、数据库系统、机器学习和设计模式。
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {education.map(([label, value]) => (
              <div key={label} className="border-[3px] border-[#0d277c] rounded-2xl p-5 bg-white shadow-[4px_4px_0px_0px_rgba(13,39,124,0.18)]">
                <div className="text-sm font-bold text-[#ad4422] mb-1">{label}</div>
                <div className="text-lg md:text-xl font-bold text-[#0d277c]">{value}</div>
              </div>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-[#0d277c] text-white border-[3px] border-[#0d277c] rounded-2xl p-6">
              <h3 className="text-xl font-bold mb-2">竞赛与奖学金</h3>
              <p className="text-white/85 leading-relaxed">
                美国大学生数学建模 H 奖、Mathercup 全国一等奖、国家励志奖学金、校二等奖学金、泰迪杯全国二等奖。
              </p>
            </div>
            <div className="bg-[#f7f9f8] border-[3px] border-[#0d277c] rounded-2xl p-6">
              <h3 className="text-xl font-bold mb-2 text-[#0d277c]">成长方式</h3>
              <p className="text-gray-600 leading-relaxed">
                更偏长期主义：先明确目标，再持续补课，用真实项目和线上业务检验学习效果。
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
