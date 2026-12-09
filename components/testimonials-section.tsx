import { strengths } from "@/lib/content"

export function TestimonialsSection() {
  return (
    <section id="strengths" className="container mx-auto scroll-mt-8 px-4 py-16 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-3xl">
          <h2 className="mb-4 text-3xl font-bold leading-tight text-[#0d277c] md:text-5xl">
            个人 <span className="inline-block bg-[#ad4422] px-3 py-1 text-white">优势</span>
          </h2>
          <p className="text-base font-medium leading-relaxed text-gray-600 md:text-lg">
            用真实业务经历说明全栈能力、工程判断和持续成长，而不是停留在工具清单。
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {strengths.map((strength, index) => (
            <article
              key={strength.title}
              className={`${strength.color} rounded-3xl border-4 border-[#0d277c] p-8 shadow-[6px_6px_0px_0px_rgba(13,39,124,0.16)] md:p-10`}
            >
              <div className="mb-5 flex items-center justify-between gap-4">
                <h3 className="text-2xl font-bold md:text-3xl">{strength.title}</h3>
                <span className="text-sm font-bold opacity-60">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <p className="text-base font-medium leading-relaxed opacity-85 md:text-lg md:leading-8">{strength.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
