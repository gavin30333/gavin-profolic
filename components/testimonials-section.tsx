export function TestimonialsSection() {
  return (
    <section className="container mx-auto px-4 py-16 md:py-24">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-[1.08fr_0.92fr] gap-8 items-stretch">
          <div className="bg-white border-4 border-[#0d277c] rounded-3xl p-8 md:p-12 shadow-[8px_8px_0px_0px_rgba(13,39,124,1)]">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight text-[#0d277c]">
              成长 <span className="bg-[#00a0e2] text-white px-3 py-1 inline-block">底色</span>
            </h2>
            <p className="text-xl md:text-3xl leading-relaxed font-bold text-[#0d277c]">
              我更偏长期主义：先把目标想清楚，再把能力补起来。转专业、项目训练和连续实习，让我逐渐形成了稳定交付、主动补课、重视线上质量的工作方式。
            </p>
          </div>

          <div className="grid gap-6">
            <div className="bg-[#0d277c] text-white border-4 border-[#0d277c] rounded-3xl p-8">
              <h3 className="text-2xl font-bold mb-3">家庭影响</h3>
              <p className="text-white/85 leading-relaxed text-lg">
                家庭带给我的影响是务实和责任感。做选择时我会看长期价值，不太只追短期光环。
              </p>
            </div>
            <div className="bg-[#00a0e2] text-white border-4 border-[#0d277c] rounded-3xl p-8">
              <h3 className="text-2xl font-bold mb-3">职业定位</h3>
              <p className="text-white/90 leading-relaxed text-lg">
                我希望成为能把技术学习、产品体验和业务交付连起来的前端工程师。
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
