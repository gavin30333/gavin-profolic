import type { SkillVisual as SkillVisualName } from "@/lib/content"

type SkillVisualProps = {
  variant: SkillVisualName
}

export function SkillVisual({ variant }: SkillVisualProps) {
  return (
    <div data-skill-visual={variant} className="relative h-[180px] w-full overflow-hidden">
      <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_1px_1px,rgba(255,255,255,.8)_1px,transparent_0)] [background-size:22px_22px]" />
      <div className="relative flex h-full items-center justify-center p-5">
        {variant === "frontend" ? <FrontendVisual /> : null}
        {variant === "backend" ? <BackendVisual /> : null}
        {variant === "agent" ? <AgentSkillVisual /> : null}
        {variant === "stability" ? <StabilityVisual /> : null}
      </div>
    </div>
  )
}

function FrontendVisual() {
  return (
    <svg viewBox="0 0 420 180" role="img" aria-label="前端与跨端浏览器、移动端和组件结构示意图" className="h-auto w-full">
      <rect x="24" y="24" width="276" height="128" rx="16" fill="#ffffff" />
      <circle cx="44" cy="42" r="5" fill="#00a0e2" />
      <circle cx="60" cy="42" r="5" fill="#8edcf5" />
      <circle cx="76" cy="42" r="5" fill="#dff6ff" />
      <rect x="42" y="60" width="92" height="42" rx="10" fill="#dff6ff" />
      <rect x="146" y="60" width="60" height="15" rx="7.5" fill="#0d277c" />
      <rect x="146" y="84" width="128" height="8" rx="4" fill="#8edcf5" />
      <rect x="146" y="100" width="106" height="8" rx="4" fill="#c9e9f4" />
      <rect x="42" y="116" width="232" height="18" rx="9" fill="#f2f9fc" />
      <rect x="274" y="28" width="118" height="148" rx="22" fill="#0d277c" />
      <rect x="286" y="42" width="94" height="120" rx="14" fill="#ffffff" />
      <rect x="298" y="56" width="70" height="32" rx="8" fill="#8edcf5" />
      <rect x="298" y="98" width="52" height="8" rx="4" fill="#00a0e2" />
      <rect x="298" y="114" width="70" height="8" rx="4" fill="#c9e9f4" />
      <rect x="298" y="130" width="44" height="8" rx="4" fill="#c9e9f4" />
      <g>
        <rect x="70" y="8" width="90" height="28" rx="14" fill="#ffffff" />
        <text x="115" y="27" textAnchor="middle" fill="#0d277c" fontSize="12" fontWeight="700">Vue · React</text>
      </g>
    </svg>
  )
}

function BackendVisual() {
  return (
    <svg viewBox="0 0 420 180" role="img" aria-label="后端服务、Redis、Kafka 和数据库结构示意图" className="h-auto w-full">
      <g fill="none" stroke="#8ee8ff" strokeWidth="2.5" strokeDasharray="7 7">
        <path d="M150 88 L182 88" />
        <path d="M238 88 L270 88" />
        <path d="M210 122 L210 142" />
      </g>
      <rect x="48" y="52" width="102" height="84" rx="18" fill="#ffffff" />
      <text x="99" y="84" textAnchor="middle" fill="#0d277c" fontSize="13" fontWeight="700">Spring Boot</text>
      <rect x="68" y="100" width="62" height="8" rx="4" fill="#8edcf5" />
      <rect x="78" y="116" width="42" height="7" rx="3.5" fill="#c9e9f4" />

      <rect x="184" y="44" width="54" height="78" rx="18" fill="#00a0e2" />
      <circle cx="211" cy="68" r="6" fill="#ffffff" />
      <circle cx="211" cy="88" r="6" fill="#ffffff" />
      <circle cx="211" cy="108" r="6" fill="#ffffff" />

      <rect x="270" y="52" width="102" height="84" rx="18" fill="#ffffff" />
      <text x="321" y="82" textAnchor="middle" fill="#0d277c" fontSize="13" fontWeight="700">MySQL</text>
      <ellipse cx="321" cy="104" rx="30" ry="10" fill="#dff6ff" />
      <path d="M291 104 L291 120 C291 126 304 130 321 130 C338 130 351 126 351 120 L351 104" fill="#c9e9f4" />
      <path d="M291 112 C291 118 304 122 321 122 C338 122 351 118 351 112" fill="none" stroke="#ffffff" strokeWidth="2" />

      <rect x="160" y="137" width="100" height="30" rx="15" fill="#ffffff" />
      <text x="210" y="156" textAnchor="middle" fill="#0d277c" fontSize="12" fontWeight="700">Redis · Kafka</text>
    </svg>
  )
}

function AgentSkillVisual() {
  return (
    <svg viewBox="0 0 420 180" role="img" aria-label="AI Agent、MCP、RAG、Harness 与评测结构示意图" className="h-auto w-full">
      <g fill="none" stroke="#ffd8c7" strokeWidth="2.5" strokeDasharray="7 7">
        <path d="M148 88 L178 88" />
        <path d="M242 88 L272 88" />
        <path d="M210 62 L210 44" />
        <path d="M210 114 L210 136" />
      </g>
      <rect x="68" y="52" width="80" height="72" rx="16" fill="#ffffff" />
      <text x="108" y="84" textAnchor="middle" fill="#0d277c" fontSize="13" fontWeight="700">MCP</text>
      <text x="108" y="104" textAnchor="middle" fill="#667085" fontSize="11" fontWeight="600">Tools</text>

      <rect x="178" y="50" width="64" height="76" rx="20" fill="#00a0e2" />
      <circle cx="210" cy="76" r="12" fill="#ffffff" />
      <path d="M202 76 L208 82 L219 69" fill="none" stroke="#00a0e2" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <text x="210" y="108" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">Agent</text>

      <rect x="272" y="52" width="80" height="72" rx="16" fill="#ffffff" />
      <text x="312" y="84" textAnchor="middle" fill="#0d277c" fontSize="13" fontWeight="700">RAG</text>
      <text x="312" y="104" textAnchor="middle" fill="#667085" fontSize="11" fontWeight="600">Knowledge</text>

      <rect x="146" y="10" width="128" height="28" rx="14" fill="#ffffff" />
      <text x="210" y="29" textAnchor="middle" fill="#ad4422" fontSize="12" fontWeight="700">Harness · Skill</text>
      <rect x="142" y="134" width="136" height="30" rx="15" fill="#ffffff" />
      <text x="210" y="154" textAnchor="middle" fill="#ad4422" fontSize="12" fontWeight="700">Agent 评测 · E2E</text>
    </svg>
  )
}

function StabilityVisual() {
  return (
    <svg viewBox="0 0 420 180" role="img" aria-label="线上稳定性监控、告警和性能曲线示意图" className="h-auto w-full">
      <rect x="38" y="24" width="256" height="132" rx="18" fill="#ffffff" />
      <rect x="58" y="44" width="70" height="9" rx="4.5" fill="#0d277c" />
      <rect x="58" y="64" width="44" height="8" rx="4" fill="#ad4422" />
      <path d="M60 126 L104 110 L136 118 L174 82 L208 94 L240 62 L274 70" fill="none" stroke="#00a0e2" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M60 126 L104 110 L136 118 L174 82 L208 94 L240 62 L274 70 L274 140 L60 140 Z" fill="#00a0e2" fillOpacity="0.1" />
      <circle cx="240" cy="62" r="7" fill="#ad4422" />
      <circle cx="240" cy="62" r="13" fill="none" stroke="#ad4422" strokeWidth="2" opacity="0.4" />

      <rect x="308" y="28" width="78" height="54" rx="14" fill="#ffffff" />
      <text x="347" y="52" textAnchor="middle" fill="#0d277c" fontSize="16" fontWeight="700">1.69s</text>
      <text x="347" y="68" textAnchor="middle" fill="#667085" fontSize="10" fontWeight="600">LCP</text>
      <rect x="308" y="94" width="78" height="62" rx="14" fill="#ffffff" />
      <text x="347" y="118" textAnchor="middle" fill="#2bb673" fontSize="14" fontWeight="700">HEALTHY</text>
      <text x="347" y="138" textAnchor="middle" fill="#667085" fontSize="10" fontWeight="600">Sentry · E2E</text>
    </svg>
  )
}
