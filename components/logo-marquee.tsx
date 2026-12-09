export function LogoMarquee() {
  const items = [
    "AI 全栈",
    "React",
    "Vue3",
    "TypeScript",
    "Spring Boot",
    "AI Agent",
    "MCP / RAG",
    "RWA / Web3",
    "Kafka / Redis",
  ]

  return (
    <div className="overflow-hidden">
      <div className="relative overflow-hidden bg-black py-16 -rotate-[5deg] mt-32 mb-16 min-w-[120vw] -mx-[10vw] left-0">
        <div className="flex items-center gap-16 animate-marquee whitespace-nowrap">
          {[...items, ...items, ...items, ...items].map((item, index) => (
            <span key={index} className="text-white text-3xl md:text-5xl font-bold tracking-normal">
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
