import Image from "next/image"
import Link from "next/link"
import { Github, Globe, Mail, Phone } from "lucide-react"

import { Button } from "@/components/ui/button"
import { profile } from "@/lib/content"

const quickLinks = [
  ["首页", "/#home"],
  ["个人介绍", "/#about"],
  ["能力结构", "/#skills"],
  ["项目作品", "/#portfolio"],
  ["实习经历", "/#experience"],
  ["个人优势", "/#strengths"],
] as const

export function Footer() {
  return (
    <footer id="contact" className="bg-[#0d277c] py-12 text-white md:py-16">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 rounded-3xl border-4 border-white bg-white p-5 text-[#0d277c] md:mb-16 md:p-8">
            <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
              <div className="text-center md:text-left">
                <h3 className="text-2xl font-bold md:text-3xl">保持联系</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600 md:text-base">
                  欢迎交流 AI 全栈开发、Agent 工程实践和实习机会。
                </p>
              </div>
              <Button
                asChild
                className="h-auto w-full rounded-xl bg-[#0d277c] px-8 py-4 text-base font-semibold text-white hover:bg-[#0a2266] sm:w-auto"
              >
                <a href={`mailto:${profile.email}`}>
                  <Mail className="h-5 w-5" />
                  发送邮件
                </a>
              </Button>
            </div>
          </div>

          <div className="mb-12 grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4 md:gap-12">
            <div>
              <div className="mb-4 flex items-center gap-2">
                <div className="relative h-10 w-10 flex-shrink-0 overflow-hidden rounded-full border-2 border-white">
                  <Image
                    src="/images/me.png"
                    alt={profile.name}
                    fill
                    sizes="40px"
                    className="scale-[1.12] object-cover object-[50%_42%]"
                  />
                </div>
                <span className="text-lg font-bold md:text-xl">{profile.name}</span>
              </div>
              <p className="mb-6 text-sm leading-relaxed text-gray-300">
                {profile.title} · {profile.classYear}
              </p>
              <div className="flex gap-3">
                <a
                  href={profile.github}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#00a0e2] transition-opacity hover:opacity-80"
                  aria-label="GitHub"
                >
                  <Github className="h-5 w-5" />
                </a>
                <a
                  href={profile.website}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#ad4422] transition-opacity hover:opacity-80"
                  aria-label="个人网站"
                >
                  <Globe className="h-5 w-5" />
                </a>
              </div>
            </div>

            <div>
              <h3 className="mb-4 font-bold">快速链接</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                {quickLinks.map(([label, href]) => (
                  <li key={href}>
                    <Link href={href} className="transition-colors hover:text-white">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-4 font-bold">能力关键词</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>React / Vue3 / TypeScript</li>
                <li>Spring Boot / MySQL / Redis / Kafka</li>
                <li>AI Agent / MCP / RAG / Harness</li>
                <li>RWA / Web3J / 多链与链上对账</li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 font-bold">联系方式</h3>
              <ul className="space-y-3 text-sm text-gray-300">
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  <a href={`mailto:${profile.email}`} className="transition-colors hover:text-white">
                    {profile.email}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  <span>{profile.phone}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Globe className="h-4 w-4" />
                  <a href={profile.website} className="transition-colors hover:text-white">
                    gavin-profolic.vercel.app
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-8 text-center text-sm text-gray-300">
            <p>© 2026 {profile.name}. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
