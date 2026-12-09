import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { DetailPage } from "@/components/detail-page"
import { Footer } from "@/components/footer"
import { Navigation } from "@/components/navigation"
import { experiences, getExperience, projects } from "@/lib/content"

type ExperiencePageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return experiences.map((experience) => ({ slug: experience.slug }))
}

export async function generateMetadata({ params }: ExperiencePageProps): Promise<Metadata> {
  const { slug } = await params
  const experience = getExperience(slug)

  if (!experience) {
    return { title: "实习经历未找到" }
  }

  return {
    title: `${experience.company}实习经历 | 陈家源`,
    description: experience.summary,
  }
}

export default async function ExperiencePage({ params }: ExperiencePageProps) {
  const { slug } = await params
  const experience = getExperience(slug)

  if (!experience) {
    notFound()
  }

  const relatedProjects = experience.projects.flatMap((item) => {
    const project = item.relatedProjectSlug
      ? projects.find((candidate) => candidate.slug === item.relatedProjectSlug)
      : undefined
    return project ? [project] : []
  })
  const firstRelatedProject = relatedProjects[0]

  return (
    <>
      <Navigation />
      <DetailPage
        backHref="/#experience"
        backLabel="返回实习列表"
        eyebrow="实习经历"
        title={experience.company}
        description={experience.summary}
        period={experience.period}
        sections={experience.projects.map((project) => ({
          id: project.id,
          title: project.title,
          body: project.summary,
          bullets: project.bullets,
        }))}
        relation={
          firstRelatedProject
            ? {
                href: `/projects/${firstRelatedProject.slug}`,
                label: firstRelatedProject.title,
                description: "查看对应项目详情",
              }
            : undefined
        }
      />
      <Footer />
    </>
  )
}
