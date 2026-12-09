import Image from "next/image"
import { FolderOpen, Mail } from "lucide-react"

import { Button } from "@/components/ui/button"
import { profile } from "@/lib/content"

export function HeroSection() {
  return (
    <section id="home" className="container mx-auto scroll-mt-8 px-4 py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
        <div className="space-y-6">
          <h1 className="text-[42px] font-bold leading-[50px] md:text-[72px] md:leading-[85px]">
            你好，我是 <span className="inline-block bg-[#00a0e2] px-3 py-1 text-white">{profile.name}</span>，一名
            <br />
            <span className="inline-block bg-[#0d277c] px-3 py-1 text-white">{profile.title}</span>
          </h1>

          <div className="max-w-xl space-y-4 text-[16px] font-medium leading-[28px] text-[#0d277c] md:text-[18px] md:leading-[30px]">
            {profile.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 text-sm font-bold text-[#0d277c]">
            {["AI Agent", "全栈开发", "性能优化", "线上稳定性"].map((item) => (
              <span key={item} className="rounded-full border-2 border-[#0d277c] bg-white px-4 py-1.5">
                {item}
              </span>
            ))}
          </div>

          <div className="flex flex-col gap-4 pt-4 sm:flex-row sm:flex-wrap sm:gap-7">
            <Button
              asChild
              className="h-auto w-full rounded-lg bg-[#0d277c] px-8 py-5 text-base font-semibold text-white hover:bg-[#0a2266] sm:w-auto sm:min-w-[240px] md:px-[62px] md:py-[22px] md:text-lg"
            >
              <a href={`mailto:${profile.email}`}>
                <Mail className="h-5 w-5" />
                联系我
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-auto w-full rounded-lg border-[3px] border-[#0d277c] bg-white px-8 py-5 text-base font-semibold hover:bg-gray-50 sm:w-auto sm:min-w-[240px] md:px-[62px] md:py-[22px] md:text-lg"
            >
              <a href="#portfolio">
                <FolderOpen className="h-5 w-5" />
                查看项目
              </a>
            </Button>
          </div>
        </div>

        <div className="flex justify-center md:justify-end">
          <div className="relative aspect-square w-full max-w-md overflow-hidden rounded-3xl border-4 border-[#0d277c] bg-[#00a0e2] shadow-[8px_8px_0px_0px_rgba(13,39,124,1)]">
            <Image
              src="/images/me.png"
              alt={`${profile.name}的照片`}
              fill
              priority
              sizes="(min-width: 768px) 448px, 100vw"
              className="scale-[1.03] object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
