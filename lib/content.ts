export type DetailSection = {
  id?: string
  title: string
  body?: string
  bullets?: string[]
}

export type Profile = {
  name: string
  title: string
  classYear: string
  email: string
  phone: string
  github: string
  website: string
  intro: string[]
  description: string
}

export type SkillVisual = "frontend" | "backend" | "agent" | "stability"

export type SkillGroup = {
  title: string
  description: string
  accent: string
  visual: SkillVisual
}

export type Strength = {
  title: string
  description: string
  color: string
}

export type ProjectVisual = "rwa" | "agent" | "hotel" | "social"

export type Project = {
  slug: string
  title: string
  tag: string
  theme: string
  visual: ProjectVisual
  metrics: string[]
  stack: string[]
  summary: string
  highlights: string[]
  sections: DetailSection[]
  relatedExperienceSlug?: string
}

export type ExperienceProject = {
  id: string
  title: string
  summary: string
  bullets: string[]
  relatedProjectSlug?: string
}

export type Experience = {
  slug: string
  period: string
  company: string
  role: string
  summary: string
  color: string
  projects: ExperienceProject[]
}

export const profile: Profile = {
  name: "陈家源",
  title: "AI 全栈工程师",
  classYear: "2027 届",
  email: "18033082459@163.com",
  phone: "18033082459",
  github: "https://github.com/gavin30333",
  website: "https://gavin-profolic.vercel.app/",
  description: "陈家源的 AI 全栈开发、Agent 工程实践、RWA 项目、实习经历与个人作品展示。",
  intro: [
    "2027 届 · 华南师范大学计算机科学与技术 · GPA 前 5% · CET-6 513",
    "拥有京东科技、影石创新、科大讯飞三段头部公司实习经历，覆盖前端、后端与 Agent 全栈开发。在京东海外金融创新事业部参与 RWA 资产数字化平台与 Alaya 企业级 AI Agent 协作平台建设。",
  ],
}

export const education = [
  ["学校", "华南师范大学 · 211 / 双一流"],
  ["专业", "计算机科学与技术 · 本科"],
  ["成绩", "GPA 3.88 / 5 · 专业前 5%"],
  ["英语", "CET-6 513"],
] as const

export const skills: SkillGroup[] = [
  {
    title: "前端与跨端",
    visual: "frontend",
    description:
      "熟悉 Vue3、React、TypeScript、Taro、Umi、Vite 和 Webpack，能够处理复杂页面、移动端交互、虚拟列表、Canvas 报表与性能优化。",
    accent: "bg-[#00a0e2]",
  },
  {
    title: "后端与数据",
    visual: "backend",
    description:
      "掌握 Java、Spring Boot 3、MyBatis-Plus、MySQL、PostgreSQL、Redis 和 Kafka，能完成接口、数据建模、缓存、异步链路、并发控制与幂等设计。",
    accent: "bg-[#0d277c]",
  },
  {
    title: "AI Agent 工程",
    visual: "agent",
    description:
      "实践 MCP、Skill、RAG、Harness、Agent 评测、SDD/TDD，以及基于 SSE + Operation ID、Temporal 的异步状态与长任务编排。",
    accent: "bg-[#ad4422]",
  },
  {
    title: "工程化与稳定性",
    visual: "stability",
    description:
      "具备 RWA 资产生命周期、Token 与多签、链上对账、限流降级、Sentry 监控、弱网重连、E2E 测试和线上可观测性经验。",
    accent: "bg-[#c65a34]",
  },
]

export const strengths: Strength[] = [
  {
    title: "全栈闭环",
    description:
      "能从 Vue / React 前端，到 Spring Boot 接口、数据库、缓存、异步链路与部署验证完成闭环，并在 RWA、Agent 协作平台等复杂业务中落地。",
    color: "bg-[#0d277c] text-white",
  },
  {
    title: "Agent 工程化",
    description:
      "实践 MCP、Skill、RAG、Harness、Agent 评测和 SDD/TDD，关注模型能力边界、可追溯性、结构校验与人机确认。",
    color: "bg-[#00a0e2] text-white",
  },
  {
    title: "性能与稳定性",
    description:
      "有 LCP、长列表、轨迹渲染、Sentry、弱网重连、幂等、限流降级等实战优化经验，重视线上可观测性和故障恢复。",
    color: "bg-white text-[#0d277c]",
  },
  {
    title: "快速学习与业务理解",
    description:
      "从管理学转入计算机，通过课程、项目与三段实习快速补齐技术栈，能够理解金融、RWA、Agent 和社交产品的业务约束并推进交付。",
    color: "bg-[#f7f9f8] text-[#0d277c]",
  },
]

export const projects: Project[] = [
  {
    slug: "rwa-asset-platform",
    visual: "rwa",
    metrics: ["LCP 5s → 1.69s", "核心 QPS 80"],
    title: "RWA 资产数字化与资金管理平台",
    tag: "京东科技 / RWA 全栈",
    theme: "bg-[#0d277c]",
    stack: ["Vue3", "TypeScript", "Spring Boot 3", "Kafka", "Redis", "Web3J"],
    summary:
      "面向新能源设备、商品及金融资产的 RWA 管理平台，覆盖设备接入、数据存证、资产全生命周期、Token 发行与流通、钱包与多签、链上对账及储备证明。",
    highlights: [
      "负责资产包创建、发布、撤销、注销，以及资金明细全生命周期和统一业务状态流转。",
      "通过 Redis 实现资产包级并发控制，结合 Kafka 防重复提交、补偿和幂等机制。",
      "使用虚拟列表、Canvas 自绘报表和视口裁切优化十万级车辆轨迹，LCP 从 5s 降至 1.69s。",
      "参与 OpenAI 对外服务的鉴权、参数校验、限流监控与接口测试，核心接口 QPS 稳定在 80。",
    ],
    sections: [
      {
        title: "项目定位",
        body: "平台连接资产端、资金端与链上凭证，既要支撑复杂业务状态与多角色审批，也要保证并发操作、异步回调和链上链下数据的一致性。",
      },
      {
        title: "资产与资金全链路",
        bullets: [
          "负责资产包创建、发布、撤回、注销和 Token 操作，以及资金明细全生命周期。",
          "抽象统一业务状态流转与权限校验，保障运营、审批和审计口径一致。",
          "前端重点负责可复用组件、全局状态管理、虚拟列表、高性能地图和报表可视化。",
        ],
      },
      {
        title: "并发、幂等与稳定性",
        bullets: [
          "针对多人编辑、批量发布和多来源异步回调，使用 Redis 实现资产包级并发控制。",
          "结合 Kafka 实现重复提交防护和幂等补偿，避免数据覆盖、重复推送和状态回写错误。",
          "参与接口鉴权、参数校验、错误码、分页和版本规范建设，并通过缓存、索引、限流和监控告警提升稳定性。",
        ],
      },
      {
        title: "性能优化",
        bullets: [
          "使用虚拟列表优化长列表展示，通过 Canvas 自绘资产报表和图表。",
          "针对十万级车辆轨迹图片采用视口裁切等方式优化渲染，LCP 从 5s 优化至 1.69s。",
        ],
      },
    ],
    relatedExperienceSlug: "jd-tech",
  },
  {
    slug: "alaya-agent-platform",
    visual: "agent",
    metrics: ["SSE + Operation ID", "Candidate → Human"],
    title: "Alaya 企业级 AI Agent 协作平台",
    tag: "京东科技 / AI Agent 全栈",
    theme: "bg-[#ad4422]",
    stack: ["React 19", "TypeScript", "Vite", "SSE", "Spring Boot", "Temporal", "Kafka"],
    summary:
      "面向企业交付的 AI 原生协作平台，将自然语言目标转化为可追溯的 Requirement、Work Item 与 Delivery Contract，并约束 Agent、Tool、Skill 和审批过程。",
    highlights: [
      "参与 Agent Runtime MVP，支持需求理解、任务拆分建议和合同草案生成。",
      "模型输出统一作为 Candidate，经结构校验和人工确认后才进入业务对象或执行动作。",
      "使用 SSE + Operation ID 设计异步状态反馈，覆盖等待、冲突、失败和恢复场景。",
      "结合 Bad Case 分类、任务成功率、人工接受率、结构合规率和耗时推进评测迭代。",
    ],
    sections: [
      {
        title: "产品定位",
        body: "平台强调可追溯、可治理的人机协作：人保留关键确认与验收权，Agent 负责理解目标、拆解任务和生成交付草案，Tool 与 Skill 在受控边界内执行。",
      },
      {
        title: "Agent Runtime MVP",
        bullets: [
          "将自然语言目标转化为 Requirement、Work Item 和 Delivery Contract。",
          "模型输出统一作为 Candidate，经过结构校验后进入人工确认。",
          "不直接写入业务对象或执行高风险动作，降低模型不确定性带来的业务风险。",
        ],
      },
      {
        title: "核心挑战",
        bullets: [
          "通过不可变变更、版本 Hash 和幂等键处理重复提交、覆盖新版本和任务中断恢复。",
          "把模型能力约束在可治理边界内，同时保留足够的自动化空间。",
          "前后端共同设计异步状态和失败恢复体验，避免长任务对用户失去透明度。",
        ],
      },
      {
        title: "全栈闭环与评测",
        bullets: [
          "前端基于 React 19、TypeScript、Vite 和 SSE 构建实时协作体验。",
          "后端结合 Spring Boot、PostgreSQL、Kafka、Temporal 与 Python Agent Runtime。",
          "用 Bad Case 分类、成功率、人工接受率、结构合规率和耗时持续推动评测迭代。",
        ],
      },
    ],
    relatedExperienceSlug: "jd-tech",
  },
  {
    slug: "yisu-hotel-platform",
    visual: "hotel",
    metrics: ["C 端 + B 端 + API", "直通 Offer"],
    title: "易宿酒店预订平台",
    tag: "携程训练营 / AI 全栈",
    theme: "bg-[#00a0e2]",
    stack: ["React", "Taro", "Umi", "Express", "Vercel"],
    summary:
      "移动端用户链路、管理后台与后端接口的完整闭环，覆盖城市选择、日期选择、酒店搜索、详情查看、房型选择、预订支付、酒店管理和审核服务。",
    highlights: [
      "独立承担数据库设计与后端接口设计。",
      "落地权限控制、异常捕获、弱网重试和降级兜底。",
      "获得携程前端训练营 AI 全栈直通 Offer。",
    ],
    sections: [
      {
        title: "项目定位",
        body: "以酒店预订为业务载体，从 C 端搜索与预订体验，到 B 端酒店管理、审核和权限控制，再到后端数据与接口，完成一套可独立演示的全栈闭环。",
      },
      {
        title: "关键工作",
        bullets: [
          "完成城市、日期、酒店、房型和订单等核心页面的移动端交互。",
          "独立设计数据库结构与后端接口，覆盖搜索、详情、预订和管理流程。",
          "实现权限控制、异常捕获、弱网重试、加载态和降级兜底。",
        ],
      },
      {
        title: "结果",
        bullets: ["项目获得携程前端训练营 AI 全栈直通 Offer。"],
      },
    ],
  },
  {
    slug: "flipped-social-platform",
    visual: "social",
    metrics: ["DAU 1w+", "LCP -30%"],
    title: "Flipped 沉浸式社交平台",
    tag: "影石创新 / 移动端社交",
    theme: "bg-[#c65a34]",
    stack: ["React", "TypeScript", "Umi", "TRTC SDK", "Less"],
    summary:
      "基于 React 与飞书环境的企业内部移动端社交产品，包含随机匹配、马赛克视频通话、表情包、历史会话、举报和月老等模块。",
    highlights: [
      "参与 Flipped 消息链路开发，处理文本、系统、图片等多类型消息与会话状态。",
      "使用 WebSocket 长连接、心跳检测和断线重连，兼容前后台切换和弱网环境。",
      "通过 CDN、预加载、虚拟列表和批量取数优化 LCP 约 30%，代码量下降 20%。",
    ],
    sections: [
      {
        title: "项目定位",
        body: "面向企业内部员工的沉浸式社交应用，重点处理实时消息、视频互动、弱网体验和移动端双端兼容。",
      },
      {
        title: "实时消息与弱网",
        bullets: [
          "参与文本、系统、图片等多类型消息和会话状态开发。",
          "使用 WebSocket 长连接、心跳检测和断线重连。",
          "通过指数退避重连、发送防抖、重复消息识别和异常上报处理会话异常。",
        ],
      },
      {
        title: "性能与稳定性",
        bullets: [
          "通过 CDN、预加载、虚拟列表和批量取数优化 LCP 约 30%，代码量下降 20%。",
          "使用 Sentry 开发通用异常监控插件，提升线上问题定位效率。",
          "项目服务日活 1w+、UV 4k+ 的内部用户。",
        ],
      },
    ],
    relatedExperienceSlug: "insta360",
  },
]

export const experiences: Experience[] = [
  {
    slug: "jd-tech",
    period: "2026.03 - 至今",
    company: "京东集团股份有限公司",
    role: "软件开发（全栈） · 京东科技集团 · 海外金融创新事业部",
    summary:
      "在京东海外金融创新事业部参与 RWA 资产数字化与资金管理平台、Alaya 企业级 AI Agent 协作平台的全栈开发与核心链路建设。",
    color: "bg-[#00a0e2]",
    projects: [
      {
        id: "rwa-asset-platform",
        title: "RWA 资产数字化与资金管理平台",
        summary:
          "面向新能源设备、商品及金融资产的 RWA 管理平台，覆盖设备接入、数据存证、资产全生命周期、Token 发行与流通、钱包与多签、链上对账及储备证明。",
        bullets: [
          "负责资产包与资金链路业务，统一状态流转、权限校验、运营审批和审计口径。",
          "通过 Redis 实现资产包级并发控制，结合 Kafka 防重复提交和幂等补偿。",
          "使用虚拟列表、Canvas 报表和视口裁切优化十万级车辆轨迹，LCP 从 5s 降至 1.69s。",
          "参与 OpenAI 对外服务的鉴权、参数校验、限流监控和接口测试，核心接口 QPS 稳定在 80。",
        ],
        relatedProjectSlug: "rwa-asset-platform",
      },
      {
        id: "alaya-agent-platform",
        title: "Alaya 企业级 AI Agent 协作平台",
        summary:
          "面向企业交付的 AI 原生协作平台，将自然语言目标转化为可追溯的 Requirement、Work Item 与 Delivery Contract，并约束 Agent、Tool、Skill 和审批过程。",
        bullets: [
          "参与 Agent Runtime MVP，支持需求理解、任务拆分建议和合同草案生成。",
          "模型输出统一作为 Candidate，经结构校验和人工确认后才进入业务对象或执行动作。",
          "使用 SSE + Operation ID 设计异步状态反馈，覆盖等待、冲突、失败和恢复场景。",
          "结合 Bad Case 分类、任务成功率、人工接受率、结构合规率和耗时推进评测迭代。",
        ],
        relatedProjectSlug: "alaya-agent-platform",
      },
    ],
  },
  {
    slug: "insta360",
    period: "2025.12 - 2026.03",
    company: "影石创新股份有限公司",
    role: "软件开发 · IT 部效率产品部",
    summary:
      "负责基于飞书平台的自研提效工具开发，深度参与 Flipped 社交应用，并独立完成海报助手等 2 个从 0 到 1 的提效工具。",
    color: "bg-[#ad4422]",
    projects: [
      {
        id: "flipped",
        title: "Flipped 沉浸式社交平台",
        summary:
          "面向企业内部员工的移动端社交产品，覆盖随机匹配、马赛克视频通话、表情包、历史会话、举报和月老等模块。",
        bullets: [
          "参与消息链路开发，处理文本、系统、图片等多类型消息和会话状态。",
          "使用 WebSocket 长连接、心跳检测、断线重连和异常上报保障弱网体验。",
          "通过 CDN、预加载、虚拟列表和批量取数将 LCP 优化约 30%，代码量下降 20%。",
          "项目服务日活 1w+、UV 4k+ 的内部用户。",
        ],
        relatedProjectSlug: "flipped-social-platform",
      },
      {
        id: "internal-tools",
        title: "内部提效工具与异常监控",
        summary:
          "独立开发海报助手等 2 个从 0 到 1 的业务提效工具，并基于 Sentry 开发通用异常上报插件。",
        bullets: [
          "围绕内部运营和内容生产场景沉淀可复用工具能力。",
          "基于 Sentry 统一异常上报与监控口径，提升线上问题定位效率。",
        ],
      },
    ],
  },
  {
    slug: "iflytek",
    period: "2025.09 - 2025.11",
    company: "科大讯飞股份有限公司",
    role: "软件开发 · 运营商事业部 AI 云平台项目组",
    summary:
      "全程跟进讯飞星火 AI 平台项目需求评审、开发、测试和上线链路，负责跨端适配、权限控制、MCP 广场搭建和通用组件库二次开发。",
    color: "bg-[#0d277c]",
    projects: [
      {
        id: "spark-ai-platform",
        title: "讯飞星火 AI 云平台",
        summary:
          "面向运营商业务场景的 AI 平台项目，覆盖前端组件、权限、MCP 广场与多项平台工具能力。",
        bullets: [
          "独立完成部分组件开发，负责跨端适配、权限控制和 MCP 广场搭建。",
          "主导通用组件库二次开发，完成定制弹窗、可变宽度列表等 5+ 高复用组件。",
          "参与权限管理 30+ 接口联调，开发 9+ Excel 导出工具方法。",
        ],
      },
    ],
  },
]

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug)
}

export function getExperience(slug: string) {
  return experiences.find((experience) => experience.slug === slug)
}
