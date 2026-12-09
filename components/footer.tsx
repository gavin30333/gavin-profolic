import { Github, Mail, Phone, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Image from "next/image"

export function Footer() {
  return (
    <footer id="contact" className="bg-[#0d277c] text-white py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 md:mb-16 relative">
            <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6">
              <div className="w-24 h-24 md:w-36 md:h-36 rounded-full flex items-center justify-center flex-shrink-0 relative">
                <Image
                  src="/images/me.png"
                  alt="陈家源"
                  width={180}
                  height={180}
                  className="object-cover rounded-full"
                />
              </div>

              <div className="w-full flex-1 bg-white border-4 border-[#0d277c] rounded-3xl py-4 px-4 md:py-6 md:px-8 flex flex-col md:flex-row items-center gap-4 md:gap-6">
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-xl md:text-2xl font-bold text-[#0d277c]">保持联系</h3>
                  <p className="text-gray-600 text-sm mt-1">欢迎交流前端开发、AI 工程实践和实习机会</p>
                </div>

                <div className="relative w-full md:w-auto md:min-w-[400px] lg:min-w-[480px]">
                  <Input
                    type="email"
                    placeholder="18033082459@163.com"
                    className="border-4 border-[#0d277c] rounded-xl px-4 md:px-6 h-14 md:h-16 pr-32 md:pr-44 text-base md:text-lg placeholder:text-gray-500"
                  />
                  <Button className="absolute right-2 top-2 bottom-2 bg-[#0d277c] text-white hover:bg-[#0a2266] rounded-[10px] px-6 md:px-10 text-sm md:text-base font-semibold whitespace-nowrap h-auto">
                    联系
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                    src="/images/me.png"
                    alt="陈家源"
                    width={32}
                    height={32}
                    className="object-cover"
                  />
                </div>
                <span className="text-lg md:text-xl font-bold">陈家源</span>
              </div>
              <p className="text-gray-300 mb-6 text-sm leading-relaxed">
                前端开发 · AI Agent 全栈经验 · 2027 届
              </p>
              <div className="flex gap-3">
                <a href="https://github.com/gavin30333" className="w-10 h-10 bg-[#00a0e2] rounded-full flex items-center justify-center hover:opacity-80 transition-opacity" aria-label="GitHub">
                  <Github className="w-5 h-5" />
                </a>
                <a href="https://gavin-profolic.vercel.app/" className="w-10 h-10 bg-[#ad4422] rounded-full flex items-center justify-center hover:opacity-80 transition-opacity" aria-label="个人网站">
                  <Globe className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-bold mb-4">快速链接</h3>
              <ul className="space-y-2 text-gray-300 text-sm">
                <li>
                  <a href="#home" className="hover:text-white transition-colors">
                    首页
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-white transition-colors">
                    关于我
                  </a>
                </li>
                <li>
                  <a href="#portfolio" className="hover:text-white transition-colors">
                    项目作品
                  </a>
                </li>
                <li>
                  <a href="#experience" className="hover:text-white transition-colors">
                    实习经历
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold mb-4">能力关键词</h3>
              <ul className="space-y-2 text-gray-300 text-sm">
                <li>React / Vue3 / TypeScript</li>
                <li>Taro / Umi / Vite</li>
                <li>Spring Boot / MySQL / Redis</li>
                <li>AI Agent / MCP / Skill</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold mb-4">联系方式</h3>
              <ul className="space-y-3 text-gray-300 text-sm">
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <a href="mailto:18033082459@163.com" className="hover:text-white transition-colors">
                    18033082459@163.com
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>18033082459</span>
                </li>
                <li className="flex items-center gap-2">
                  <Globe className="w-4 h-4" />
                  <a href="https://gavin-profolic.vercel.app/" className="hover:text-white transition-colors">
                    gavin-profolic.vercel.app
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-8 text-center text-gray-300 text-sm">
            <p>© 2026 陈家源. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
