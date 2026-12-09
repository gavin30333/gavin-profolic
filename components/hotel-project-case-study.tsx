import Image from "next/image"
import Link from "next/link"
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Database,
  ExternalLink,
  Github,
  Layers3,
  MapPinned,
  Monitor,
  Radio,
  ShieldCheck,
  Smartphone,
} from "lucide-react"

import { hotelCaseStudy } from "@/lib/hotel-case-study"

type PhoneMockupProps = {
  src: string
  alt: string
  priority?: boolean
  className?: string
}

function PhoneMockup({ src, alt, priority = false, className = "" }: PhoneMockupProps) {
  return (
    <div
      className={`relative w-[224px] overflow-hidden rounded-[38px] border-[7px] border-[#071746] bg-[#071746] shadow-[0_24px_60px_rgba(5,20,70,0.35)] ${className}`}
    >
      <div className="absolute left-1/2 top-2 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-[#071746]" />
      <div className="relative aspect-[9/19] overflow-hidden rounded-[29px] bg-white">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="224px"
          className="object-cover object-top"
        />
      </div>
    </div>
  )
}

function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
}: {
  eyebrow: string
  title: string
  description: string
  light?: boolean
}) {
  return (
    <div className="mb-10 max-w-3xl md:mb-14">
      <div className={`mb-3 text-sm font-bold tracking-[0.18em] ${light ? "text-[#8ee8ff]" : "text-[#ad4422]"}`}>
        {eyebrow}
      </div>
      <h2 className={`text-3xl font-bold leading-tight md:text-5xl ${light ? "text-white" : "text-[#0d277c]"}`}>
        {title}
      </h2>
      <p className={`mt-4 text-base font-medium leading-relaxed md:text-lg ${light ? "text-white/75" : "text-gray-600"}`}>
        {description}
      </p>
    </div>
  )
}

export function HotelProjectCaseStudy() {
  return (
    <main data-hotel-case-study="true" className="min-h-screen overflow-hidden bg-[#f7f9f8]">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <Link
          href="/#portfolio"
          className="inline-flex items-center gap-2 rounded-full border-2 border-[#0d277c] bg-white px-4 py-2 text-sm font-bold text-[#0d277c] transition-transform hover:-translate-x-1"
        >
          <ArrowLeft className="h-4 w-4" />
          返回项目列表
        </Link>

        <section className="relative mx-auto mt-8 max-w-7xl overflow-hidden rounded-[36px] border-4 border-[#0d277c] bg-[#0d277c] text-white shadow-[12px_12px_0px_0px_rgba(13,39,124,1)]">
          <div className="absolute inset-0 opacity-15 [background-image:linear-gradient(rgba(255,255,255,.25)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.25)_1px,transparent_1px)] [background-size:36px_36px]" />
          <div className="relative grid items-center gap-10 p-7 md:p-12 lg:grid-cols-[1.08fr_0.92fr] lg:p-16">
            <div>
              <span className="inline-flex rounded-full bg-[#00a0e2] px-4 py-1.5 text-sm font-bold">{hotelCaseStudy.eyebrow}</span>
              <h1 className="mt-6 max-w-4xl text-4xl font-bold leading-tight md:text-6xl lg:text-7xl">易宿酒店预订平台</h1>
              <p className="mt-6 max-w-3xl text-base font-medium leading-relaxed text-white/80 md:text-xl md:leading-9">
                {hotelCaseStudy.subtitle}
              </p>

              <div className="mt-8 grid max-w-3xl grid-cols-2 gap-3 md:grid-cols-4">
                {hotelCaseStudy.metrics.map((metric) => (
                  <div key={metric.label} className="rounded-2xl border border-white/25 bg-white/10 p-4 backdrop-blur-sm">
                    <div className="text-xl font-bold text-[#8ee8ff] md:text-2xl">{metric.value}</div>
                    <div className="mt-1 text-xs font-semibold leading-relaxed text-white/65 md:text-sm">{metric.label}</div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                {hotelCaseStudy.links.map((link, index) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center gap-2 rounded-xl border-2 px-5 py-3 text-sm font-bold transition-all hover:-translate-y-0.5 ${
                      index < 2
                        ? "border-[#00a0e2] bg-[#00a0e2] text-white hover:bg-[#008fd0]"
                        : "border-white/45 bg-white/5 text-white hover:bg-white/15"
                    }`}
                  >
                    {link.href.includes("github") ? <Github className="h-4 w-4" /> : <ExternalLink className="h-4 w-4" />}
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="relative flex min-h-[560px] items-center justify-center lg:min-h-[650px]">
              <PhoneMockup
                src="/images/projects/hotel/user-home.png"
                alt="易宿酒店用户端首页"
                priority
                className="relative z-10 -rotate-3 lg:translate-x-10 lg:-translate-y-10"
              />
              <div className="absolute bottom-0 left-0 right-0 overflow-hidden rounded-2xl border-2 border-white/70 bg-white shadow-2xl lg:left-auto lg:right-0 lg:w-[72%]">
                <div className="flex items-center gap-2 border-b border-[#dce5ec] bg-[#f4f8fa] px-3 py-2">
                  <span className="h-2 w-2 rounded-full bg-[#ff6b6b]" />
                  <span className="h-2 w-2 rounded-full bg-[#ffd43b]" />
                  <span className="h-2 w-2 rounded-full bg-[#3bc9a5]" />
                  <span className="ml-2 text-[10px] font-bold text-[#667085]">酒店管理后台</span>
                </div>
                <Image
                  src="/images/projects/hotel/admin-dashboard.png"
                  alt="易宿酒店管理后台"
                  width={1100}
                  height={600}
                  className="h-auto w-full"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl py-16 md:py-24">
          <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr]">
            <div>
              <SectionHeading
                eyebrow="PROJECT OVERVIEW"
                title="一个项目，同时回答用户体验与运营治理"
                description="易宿不是单页练习，而是把用户预订、商户维护、管理员审核和后端数据契约串成完整业务闭环。"
              />
              <div className="space-y-4">
                {hotelCaseStudy.overview.map((paragraph, index) => (
                  <div key={paragraph} className="flex gap-4 rounded-2xl border-2 border-[#0d277c]/15 bg-white p-5">
                    <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[#0d277c] text-xs font-bold text-white">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="text-sm font-medium leading-relaxed text-gray-600 md:text-base">{paragraph}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[30px] border-[3px] border-[#0d277c] bg-white p-7 shadow-[7px_7px_0px_0px_rgba(13,39,124,0.16)] md:p-10">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#ad4422] text-white">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-bold tracking-[0.16em] text-[#ad4422]">MY ROLE</div>
                  <h3 className="text-2xl font-bold text-[#0d277c]">队长 · 全栈开发</h3>
                </div>
              </div>
              <ul className="space-y-4">
                {hotelCaseStudy.responsibilities.map((item) => (
                  <li key={item} className="flex gap-3 text-sm font-medium leading-relaxed text-gray-600 md:text-base">
                    <span className="mt-1 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-[#00a0e2] text-white">
                      <Check className="h-3 w-3" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-[#f5f9fc] p-4">
                  <Smartphone className="mb-3 h-6 w-6 text-[#00a0e2]" />
                  <div className="font-bold text-[#0d277c]">C 端体验</div>
                  <div className="mt-1 text-xs leading-relaxed text-gray-500">搜索 / 列表 / 详情 / 预订</div>
                </div>
                <div className="rounded-2xl bg-[#f5f9fc] p-4">
                  <Monitor className="mb-3 h-6 w-6 text-[#ad4422]" />
                  <div className="font-bold text-[#0d277c]">B 端治理</div>
                  <div className="mt-1 text-xs leading-relaxed text-gray-500">CRUD / 审核 / 权限 / 状态</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="product-gallery" className="mx-auto max-w-7xl rounded-[36px] bg-white py-16 md:py-24">
          <div className="px-4 md:px-10">
            <SectionHeading
              eyebrow="PRODUCT GALLERY"
              title="从查询到支付，把核心页面做成作品集"
              description="UI 还原只是起点。每个页面都对应明确的业务动作、状态来源和后端数据契约。"
            />
          </div>

          <div className="grid gap-8 px-4 md:grid-cols-2 md:px-10">
            {hotelCaseStudy.productScreens.map((screen) => (
              <article
                key={screen.id}
                className="group overflow-hidden rounded-[30px] border-[3px] border-[#0d277c] bg-white shadow-[6px_6px_0px_0px_rgba(13,39,124,0.12)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[10px_10px_0px_0px_rgba(13,39,124,1)]"
              >
                <div className={`${screen.theme} relative flex min-h-[500px] items-end justify-center overflow-hidden border-b-[3px] border-[#0d277c] px-6 pt-8`}>
                  <div className="absolute left-5 top-5 flex h-12 w-12 items-center justify-center rounded-full border-2 border-white/60 text-sm font-bold text-white">
                    {screen.index}
                  </div>
                  <div className="absolute inset-0 opacity-15 [background-image:radial-gradient(circle_at_1px_1px,rgba(255,255,255,.9)_1px,transparent_0)] [background-size:24px_24px]" />
                  <PhoneMockup
                    src={screen.image}
                    alt={screen.alt}
                    className="relative z-10 translate-y-3 transition-transform duration-500 group-hover:translate-y-0 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="p-6 md:p-8">
                  <span className="rounded-full bg-[#effaff] px-3 py-1 text-xs font-bold text-[#0d277c]">{screen.tag}</span>
                  <h3 className="mt-4 text-2xl font-bold text-[#0d277c] md:text-3xl">{screen.title}</h3>
                  <p className="mt-3 text-sm font-medium leading-relaxed text-gray-600 md:text-base">{screen.description}</p>
                  <ul className="mt-5 space-y-2.5">
                    {screen.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-2 text-sm font-medium leading-relaxed text-gray-600">
                        <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#00a0e2]" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          <div className="mx-4 mt-8 overflow-hidden rounded-[30px] border-[3px] border-[#0d277c] bg-[#eefaff] md:mx-10 md:grid md:grid-cols-[0.72fr_1.28fr]">
            <div className="flex flex-col justify-center p-7 md:p-10">
              <span className="w-fit rounded-full bg-[#00a0e2] px-3 py-1 text-xs font-bold text-white">COMPONENT SYSTEM</span>
              <h3 className="mt-4 text-2xl font-bold text-[#0d277c] md:text-3xl">{hotelCaseStudy.citySelector.title}</h3>
              <p className="mt-3 text-sm font-medium leading-relaxed text-gray-600 md:text-base">{hotelCaseStudy.citySelector.description}</p>
            </div>
            <div className="relative min-h-[300px] border-t-[3px] border-[#0d277c] bg-white md:border-l-[3px] md:border-t-0">
              <Image
                src={hotelCaseStudy.citySelector.image}
                alt={hotelCaseStudy.citySelector.alt}
                fill
                sizes="(min-width: 768px) 680px, 100vw"
                className="object-cover object-top"
              />
            </div>
          </div>
        </section>

        <section id="admin" className="mx-auto mt-16 max-w-7xl overflow-hidden rounded-[36px] border-4 border-[#0d277c] bg-[#0d277c] p-5 text-white shadow-[10px_10px_0px_0px_rgba(13,39,124,0.25)] md:mt-24 md:p-10 lg:p-14">
          <SectionHeading
            eyebrow="B-SIDE OPERATIONS"
            title={hotelCaseStudy.adminShowcase.title}
            description={hotelCaseStudy.adminShowcase.description}
            light
          />

          <div className="overflow-hidden rounded-2xl border-2 border-white/70 bg-[#f4f8fa] shadow-2xl">
            <div className="flex items-center gap-2 border-b border-[#dce5ec] bg-white px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff6b6b]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#ffd43b]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#3bc9a5]" />
              <span className="ml-3 text-xs font-bold text-[#667085]">hotel-management-system</span>
            </div>
            <Image
              src={hotelCaseStudy.adminShowcase.image}
              alt={hotelCaseStudy.adminShowcase.alt}
              width={1100}
              height={600}
              className="h-auto w-full"
            />
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {hotelCaseStudy.adminShowcase.roles.map(([role, description], index) => (
              <div key={role} className="rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-sm">
                <div className="mb-3 flex items-center justify-between">
                  <div className="font-bold text-[#8ee8ff]">{role}</div>
                  <span className="text-xs font-bold text-white/45">0{index + 1}</span>
                </div>
                <p className="text-sm leading-relaxed text-white/70">{description}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
            <div className="rounded-2xl bg-white p-6 text-[#0d277c] md:p-8">
              <div className="mb-5 flex items-center gap-3">
                <Layers3 className="h-6 w-6 text-[#ad4422]" />
                <h3 className="text-xl font-bold">双角色状态机</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {hotelCaseStudy.adminShowcase.states.map((state, index) => (
                  <div key={state} className="flex items-center gap-2">
                    <span className="rounded-full border-2 border-[#0d277c] bg-[#f4f8fa] px-3 py-1.5 text-xs font-bold">{state}</span>
                    {index < hotelCaseStudy.adminShowcase.states.length - 1 ? <ArrowRight className="h-3 w-3 text-[#ad4422]" /> : null}
                  </div>
                ))}
              </div>
              <ul className="mt-6 space-y-3">
                {hotelCaseStudy.adminShowcase.features.map((feature) => (
                  <li key={feature} className="flex gap-2 text-sm font-medium leading-relaxed text-gray-600">
                    <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#00a0e2]" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="overflow-hidden rounded-2xl border-2 border-white/60 bg-white">
              <Image
                src={hotelCaseStudy.adminShowcase.editImage}
                alt={hotelCaseStudy.adminShowcase.editAlt}
                width={1100}
                height={640}
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
        </section>

        <section id="backend" className="mx-auto max-w-7xl py-16 md:py-24">
          <SectionHeading
            eyebrow="BACKEND ARCHITECTURE"
            title="三层架构之上，补足数据、索引与实时链路"
            description="Express 负责统一中间件和业务接口，MongoDB 承担文档建模与多类索引，Pusher 负责双端实时事件分发。"
          />

          <div className="grid gap-4 md:grid-cols-3">
            {hotelCaseStudy.architecture.layers.map((layer, index) => (
              <div key={layer.title} className="relative rounded-[26px] border-[3px] border-[#0d277c] bg-white p-6 md:p-8">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#0d277c] text-sm font-bold text-white">
                  0{index + 1}
                </div>
                <div className="text-xs font-bold tracking-[0.16em] text-[#ad4422]">{layer.subtitle}</div>
                <h3 className="mt-2 text-2xl font-bold text-[#0d277c]">{layer.title}</h3>
                <p className="mt-3 text-sm font-medium leading-relaxed text-gray-600 md:text-base">{layer.description}</p>
                {index < hotelCaseStudy.architecture.layers.length - 1 ? (
                  <ArrowRight className="absolute -right-4 top-1/2 z-10 hidden h-7 w-7 -translate-y-1/2 rounded-full bg-[#00a0e2] p-1 text-white md:block" />
                ) : null}
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="rounded-[28px] border-[3px] border-[#0d277c] bg-[#0d277c] p-6 text-white md:p-8">
              <div className="mb-6 flex items-center gap-3">
                <Database className="h-6 w-6 text-[#8ee8ff]" />
                <h3 className="text-2xl font-bold">接口分组与数据契约</h3>
              </div>
              <div className="space-y-3">
                {hotelCaseStudy.architecture.apiGroups.map(([name, detail]) => (
                  <div key={name} className="rounded-2xl border border-white/15 bg-white/10 p-4">
                    <div className="font-bold text-[#8ee8ff]">{name}</div>
                    <div className="mt-1 text-sm text-white/70">{detail}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[28px] border-[3px] border-[#0d277c] bg-white p-6 md:p-8">
              <div className="mb-6 flex items-center gap-3">
                <ShieldCheck className="h-6 w-6 text-[#ad4422]" />
                <h3 className="text-2xl font-bold text-[#0d277c]">数据层设计亮点</h3>
              </div>
              <ul className="space-y-4">
                {hotelCaseStudy.architecture.dataHighlights.map((item) => (
                  <li key={item} className="flex gap-3 text-sm font-medium leading-relaxed text-gray-600 md:text-base">
                    <span className="mt-1.5 h-2.5 w-2.5 flex-shrink-0 rounded-full bg-[#00a0e2]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="deep-dives" className="mx-auto max-w-7xl rounded-[36px] bg-[#0d277c] p-5 text-white md:p-10 lg:p-14">
          <SectionHeading
            eyebrow="ENGINEERING DEEP DIVES"
            title="地图、空间索引与实时推送"
            description="把文档中最容易被写成“功能列表”的部分，展开为数据模型、组件边界和实时链路设计。"
            light
          />

          <div className="grid gap-6 lg:grid-cols-3">
            {hotelCaseStudy.deepDives.map((item) => (
              <article key={item.id} className="overflow-hidden rounded-[26px] border-2 border-white/25 bg-white text-[#0d277c]">
                <div className={`${item.accent} p-6 text-white`}>
                  <div className="flex items-center justify-between gap-3">
                    <div className="text-xs font-bold tracking-[0.16em] text-white/70">{item.eyebrow}</div>
                    {item.id === "map" ? <MapPinned className="h-6 w-6" /> : null}
                    {item.id === "geo-index" ? <Database className="h-6 w-6" /> : null}
                    {item.id === "realtime" ? <Radio className="h-6 w-6" /> : null}
                  </div>
                  <h3 className="mt-4 text-2xl font-bold">{item.title}</h3>
                  <div className="mt-3 inline-flex rounded-full border border-white/40 bg-white/10 px-3 py-1 text-xs font-bold">
                    {item.status}
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-sm font-medium leading-relaxed text-gray-600">{item.description}</p>
                  <div className="mt-5 overflow-hidden rounded-2xl bg-[#071746] p-4 font-mono text-xs text-[#8ee8ff]">
                    <div className="mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-white/40">{item.codeTitle}</div>
                    {item.codeLines.map((line) => (
                      <div key={line} className="truncate">{line}</div>
                    ))}
                  </div>
                  <ul className="mt-5 space-y-2.5">
                    {item.points.map((point) => (
                      <li key={point} className="flex gap-2 text-xs font-medium leading-relaxed text-gray-600 md:text-sm">
                        <Check className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-[#00a0e2]" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl py-16 md:py-24">
          <SectionHeading
            eyebrow="OUTCOME & REFLECTION"
            title="结果不只是一张 Offer"
            description="更重要的是建立了复杂业务页面、权限状态机、数据库建模和实时链路之间的整体判断。"
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {hotelCaseStudy.outcomes.map(([value, label], index) => (
              <div key={value} className={`rounded-[24px] border-[3px] border-[#0d277c] p-6 ${index % 2 === 0 ? "bg-[#00a0e2] text-white" : "bg-white text-[#0d277c]"}`}>
                <div className="text-2xl font-bold md:text-3xl">{value}</div>
                <p className="mt-3 text-sm font-medium leading-relaxed opacity-80">{label}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-[28px] border-[3px] border-[#0d277c] bg-[#fffaf7] p-7 md:p-10">
            <h3 className="text-2xl font-bold text-[#0d277c]">复盘：这次项目真正沉淀了什么</h3>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {hotelCaseStudy.lessons.map((lesson, index) => (
                <div key={lesson} className="rounded-2xl bg-white p-5 shadow-sm">
                  <div className="mb-3 text-xs font-bold tracking-[0.16em] text-[#ad4422]">LESSON 0{index + 1}</div>
                  <p className="text-sm font-medium leading-relaxed text-gray-600">{lesson}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href={hotelCaseStudy.links[0].href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0d277c] px-6 py-4 text-sm font-bold text-white transition-colors hover:bg-[#0a2266] md:text-base"
            >
              打开用户端
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={hotelCaseStudy.links[1].href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border-2 border-[#0d277c] bg-white px-6 py-4 text-sm font-bold text-[#0d277c] transition-colors hover:bg-[#effaff] md:text-base"
            >
              打开管理端
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <Link
              href="/#portfolio"
              className="inline-flex items-center gap-2 rounded-xl bg-[#ad4422] px-6 py-4 text-sm font-bold text-white transition-colors hover:bg-[#8f3418] md:text-base"
            >
              查看其他项目
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </div>
    </main>
  )
}
