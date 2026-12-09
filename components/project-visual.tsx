import type { ProjectVisual as ProjectVisualName } from "@/lib/content"

type ProjectVisualProps = {
  variant: ProjectVisualName
}

export function ProjectVisual({ variant }: ProjectVisualProps) {
  return (
    <div
      data-project-visual={variant}
      className="relative flex h-full min-h-[380px] w-full items-center justify-center overflow-hidden p-6 md:min-h-[520px] md:p-10"
    >
      <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,.35)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.35)_1px,transparent_1px)] [background-size:32px_32px]" />
      <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full border-[24px] border-white/10" />
      <div className="absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-white/10" />
      <div className="relative w-full max-w-[560px] transition-transform duration-500 ease-out group-hover:scale-[1.03]">
        {variant === "rwa" ? <RwaVisual /> : null}
        {variant === "agent" ? <AgentVisual /> : null}
        {variant === "hotel" ? <HotelVisual /> : null}
        {variant === "social" ? <SocialVisual /> : null}
      </div>
    </div>
  )
}

function RwaVisual() {
  return (
    <svg viewBox="0 0 560 420" role="img" aria-label="RWA 资产包、链上存证和多签流程示意图" className="h-auto w-full">
      <defs>
        <marker id="rwa-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#8ee8ff" />
        </marker>
      </defs>
      <g fill="none" stroke="#8ee8ff" strokeWidth="2.5" strokeDasharray="7 7">
        <path d="M196 240 L196 278" markerEnd="url(#rwa-arrow)" />
        <path d="M280 240 L280 278" markerEnd="url(#rwa-arrow)" />
        <path d="M364 240 L364 278" markerEnd="url(#rwa-arrow)" />
      </g>
      <rect x="96" y="58" width="368" height="182" rx="26" fill="#ffffff" />
      <rect x="120" y="82" width="88" height="28" rx="14" fill="#00a0e2" />
      <text x="164" y="101" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="700">RWA 资产包</text>
      <text x="120" y="148" fill="#0d277c" fontSize="28" fontWeight="700">¥ 12,800,000</text>
      <text x="120" y="179" fill="#667085" fontSize="14" fontWeight="600">新能源设备 · 存证完成</text>
      <circle cx="405" cy="113" r="25" fill="#0d277c" />
      <path d="M394 113 L402 121 L417 104" fill="none" stroke="#8ee8ff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="120" y="198" width="132" height="18" rx="9" fill="#dff6ff" />
      <rect x="272" y="198" width="166" height="18" rx="9" fill="#dff6ff" />
      <rect x="120" y="198" width="88" height="18" rx="9" fill="#00a0e2" />

      {[
        { x: 62, label: "数据存证", note: "Hash" },
        { x: 210, label: "Token 发行", note: "ERC" },
        { x: 358, label: "钱包多签", note: "2 / 3" },
      ].map((node) => (
        <g key={node.label}>
          <rect x={node.x} y="288" width="140" height="76" rx="20" fill="#ffffff" fillOpacity="0.96" />
          <circle cx={node.x + 28} cy="316" r="10" fill="#00a0e2" />
          <text x={node.x + 48} y="321" fill="#0d277c" fontSize="16" fontWeight="700">{node.label}</text>
          <text x={node.x + 22} y="346" fill="#667085" fontSize="13" fontWeight="600">{node.note}</text>
        </g>
      ))}
      <g fill="#ffffff" fillOpacity="0.86">
        <rect x="410" y="20" width="112" height="30" rx="15" />
        <text x="466" y="40" textAnchor="middle" fill="#0d277c" fontSize="13" fontWeight="700">链上对账 ✓</text>
      </g>
    </svg>
  )
}

function AgentVisual() {
  return (
    <svg viewBox="0 0 560 420" role="img" aria-label="Alaya Agent、Candidate 与人工确认协作示意图" className="h-auto w-full">
      <defs>
        <marker id="agent-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#ffd8c7" />
        </marker>
      </defs>
      <g fill="none" stroke="#ffd8c7" strokeWidth="3" strokeDasharray="8 8">
        <path d="M150 210 L238 210" markerEnd="url(#agent-arrow)" />
        <path d="M322 210 L410 210" markerEnd="url(#agent-arrow)" />
        <path d="M280 146 L280 96" markerEnd="url(#agent-arrow)" />
        <path d="M280 274 L280 323" markerEnd="url(#agent-arrow)" />
      </g>
      <rect x="220" y="146" width="120" height="128" rx="28" fill="#ffffff" />
      <circle cx="280" cy="188" r="22" fill="#00a0e2" />
      <path d="M268 188 L276 196 L293 177" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <text x="280" y="228" textAnchor="middle" fill="#0d277c" fontSize="17" fontWeight="700">Agent</text>
      <text x="280" y="250" textAnchor="middle" fill="#667085" fontSize="13" fontWeight="600">Runtime</text>

      <g>
        <rect x="32" y="170" width="118" height="80" rx="18" fill="#ffffff" />
        <text x="91" y="202" textAnchor="middle" fill="#0d277c" fontSize="15" fontWeight="700">自然语言</text>
        <text x="91" y="226" textAnchor="middle" fill="#667085" fontSize="13" fontWeight="600">目标 / 上下文</text>
      </g>
      <g>
        <rect x="410" y="170" width="118" height="80" rx="18" fill="#ffffff" />
        <text x="469" y="202" textAnchor="middle" fill="#0d277c" fontSize="15" fontWeight="700">Candidate</text>
        <text x="469" y="226" textAnchor="middle" fill="#667085" fontSize="13" fontWeight="600">结构校验</text>
      </g>
      <g>
        <rect x="176" y="32" width="208" height="64" rx="18" fill="#ffffff" fillOpacity="0.95" />
        <circle cx="210" cy="64" r="10" fill="#ad4422" />
        <text x="230" y="70" fill="#0d277c" fontSize="16" fontWeight="700">MCP · Skill · RAG</text>
      </g>
      <g>
        <rect x="176" y="324" width="208" height="64" rx="18" fill="#ffffff" fillOpacity="0.95" />
        <circle cx="210" cy="356" r="10" fill="#00a0e2" />
        <text x="230" y="362" fill="#0d277c" fontSize="16" fontWeight="700">人工确认 · Contract</text>
      </g>
      <text x="91" y="146" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700" opacity="0.85">INPUT</text>
      <text x="469" y="146" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700" opacity="0.85">OUTPUT</text>
    </svg>
  )
}

function HotelVisual() {
  return (
    <svg viewBox="0 0 560 420" role="img" aria-label="易宿酒店移动端、管理后台和接口闭环示意图" className="h-auto w-full">
      <g fill="none" stroke="#ffffff" strokeWidth="3" strokeDasharray="8 8" opacity="0.8">
        <path d="M208 210 L264 210" />
        <path d="M408 296 L408 330 L208 330" />
      </g>
      <rect x="54" y="34" width="162" height="342" rx="30" fill="#ffffff" />
      <rect x="68" y="54" width="134" height="302" rx="22" fill="#eefaff" />
      <rect x="84" y="76" width="102" height="34" rx="17" fill="#0d277c" />
      <text x="135" y="98" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="700">搜索酒店</text>
      <rect x="84" y="128" width="102" height="66" rx="14" fill="#ffffff" />
      <rect x="94" y="140" width="42" height="9" rx="4.5" fill="#00a0e2" />
      <rect x="94" y="158" width="76" height="7" rx="3.5" fill="#c9e9f4" />
      <rect x="94" y="174" width="58" height="7" rx="3.5" fill="#c9e9f4" />
      <rect x="84" y="208" width="102" height="66" rx="14" fill="#ffffff" />
      <rect x="94" y="220" width="48" height="9" rx="4.5" fill="#ad4422" />
      <rect x="94" y="238" width="76" height="7" rx="3.5" fill="#f3ddd5" />
      <rect x="94" y="254" width="58" height="7" rx="3.5" fill="#f3ddd5" />
      <rect x="84" y="292" width="102" height="38" rx="19" fill="#00a0e2" />
      <text x="135" y="316" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="700">立即预订</text>

      <rect x="264" y="62" width="252" height="234" rx="24" fill="#ffffff" />
      <rect x="284" y="82" width="212" height="26" rx="13" fill="#eefaff" />
      <text x="390" y="100" textAnchor="middle" fill="#0d277c" fontSize="13" fontWeight="700">酒店管理后台</text>
      <rect x="284" y="126" width="64" height="64" rx="14" fill="#dff6ff" />
      <rect x="358" y="126" width="64" height="64" rx="14" fill="#dff6ff" />
      <rect x="432" y="126" width="64" height="64" rx="14" fill="#dff6ff" />
      <path d="M298 172 L310 152 L324 164 L336 144" fill="none" stroke="#00a0e2" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="372" y="146" width="36" height="8" rx="4" fill="#00a0e2" />
      <rect x="372" y="163" width="28" height="8" rx="4" fill="#8edcf5" />
      <rect x="446" y="146" width="36" height="8" rx="4" fill="#ad4422" />
      <rect x="446" y="163" width="28" height="8" rx="4" fill="#e9b2a0" />
      <rect x="284" y="210" width="212" height="66" rx="14" fill="#f4f8fa" />
      <rect x="300" y="228" width="74" height="8" rx="4" fill="#0d277c" />
      <rect x="300" y="246" width="160" height="7" rx="3.5" fill="#c9e9f4" />
      <rect x="300" y="260" width="126" height="7" rx="3.5" fill="#c9e9f4" />

      <g>
        <rect x="308" y="316" width="200" height="46" rx="23" fill="#0d277c" />
        <text x="408" y="345" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="700">Express API · Vercel</text>
      </g>
    </svg>
  )
}

function SocialVisual() {
  return (
    <svg viewBox="0 0 560 420" role="img" aria-label="Flipped 实时消息、视频通话和弱网重连示意图" className="h-auto w-full">
      <rect x="62" y="34" width="198" height="352" rx="30" fill="#ffffff" />
      <rect x="78" y="56" width="166" height="308" rx="20" fill="#fff5f0" />
      <circle cx="105" cy="88" r="16" fill="#ad4422" />
      <text x="130" y="94" fill="#0d277c" fontSize="14" fontWeight="700">Flipped</text>
      <circle cx="218" cy="88" r="5" fill="#2bb673" />
      <rect x="92" y="124" width="96" height="42" rx="16" fill="#ffffff" />
      <rect x="104" y="138" width="60" height="7" rx="3.5" fill="#ad4422" />
      <rect x="104" y="152" width="72" height="6" rx="3" fill="#dcb3a4" />
      <rect x="136" y="182" width="92" height="42" rx="16" fill="#00a0e2" />
      <rect x="148" y="196" width="52" height="7" rx="3.5" fill="#ffffff" />
      <rect x="148" y="210" width="66" height="6" rx="3" fill="#bdefff" />
      <rect x="92" y="240" width="120" height="48" rx="16" fill="#ffffff" />
      <rect x="104" y="254" width="70" height="7" rx="3.5" fill="#0d277c" />
      <rect x="104" y="269" width="90" height="6" rx="3" fill="#b9d4df" />
      <rect x="92" y="304" width="132" height="36" rx="18" fill="#fff" stroke="#ad4422" strokeWidth="2" />
      <text x="158" y="327" textAnchor="middle" fill="#ad4422" fontSize="12" fontWeight="700">弱网重连中…</text>

      <rect x="286" y="62" width="214" height="150" rx="24" fill="#0d277c" />
      <circle cx="393" cy="128" r="34" fill="#00a0e2" />
      <circle cx="371" cy="118" r="9" fill="#ffffff" />
      <circle cx="415" cy="118" r="9" fill="#ffffff" />
      <path d="M370 148 Q393 160 416 148" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
      <rect x="314" y="174" width="158" height="24" rx="12" fill="#ffffff" fillOpacity="0.2" />
      <text x="393" y="191" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">TRTC 视频通话</text>

      <rect x="286" y="236" width="214" height="150" rx="24" fill="#ffffff" />
      <text x="308" y="270" fill="#0d277c" fontSize="15" fontWeight="700">消息链路</text>
      {[
        { y: 292, w: 152, color: "#dff6ff" },
        { y: 322, w: 122, color: "#f3ddd5" },
        { y: 352, w: 176, color: "#dff6ff" },
      ].map((row) => (
        <rect key={row.y} x="308" y={row.y} width={row.w} height="19" rx="9.5" fill={row.color} />
      ))}
    </svg>
  )
}
