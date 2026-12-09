import Link from "next/link"
import { Mail } from "lucide-react"

import { Button } from "@/components/ui/button"
import { profile } from "@/lib/content"

const navItems = [
  ["首页", "/#home"],
  ["介绍", "/#about"],
  ["能力", "/#skills"],
  ["项目", "/#portfolio"],
  ["实习", "/#experience"],
  ["优势", "/#strengths"],
] as const

export function Navigation() {
  return (
    <div className="container mx-auto px-4 pb-4 pt-8">
      <nav className="mx-auto flex max-w-3xl items-center justify-between rounded-xl border-4 border-[#0d277c] bg-white px-5 py-3 shadow-[6px_6px_0px_0px_rgba(13,39,124,1)]">
        <Link
          href="/#home"
          aria-label="返回首页"
          className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-[#0d277c]"
        >
          <span className="h-6 w-6 rounded-full bg-white" />
        </Link>

        <div className="hidden flex-1 items-center justify-center gap-6 md:flex">
          {navItems.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className="text-[18px] font-bold leading-[20px] text-[#0d277c] transition-opacity hover:opacity-70"
            >
              {label}
            </Link>
          ))}
        </div>

        <Button asChild className="h-12 min-w-[48px] flex-shrink-0 rounded-sm bg-[#0d277c] px-5 text-white hover:bg-[#0a2266]">
          <a href={`mailto:${profile.email}`} aria-label={`发送邮件给${profile.name}`}>
            <Mail className="h-10 w-10" strokeWidth={2.5} />
          </a>
        </Button>
      </nav>
    </div>
  )
}
