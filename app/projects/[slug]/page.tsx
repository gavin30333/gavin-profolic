import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { DetailPage } from "@/components/detail-page"
import { HotelProjectCaseStudy } from "@/components/hotel-project-case-study"
import { Footer } from "@/components/footer"
import { Navigation } from "@/components/navigation"
import { experiences, getProject, projects } from "@/lib/content"

type ProjectPageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)

  if (!project) {
    return { title: "项目未找到" }
  }

  return {
    title: `${project.title} | 陈家源`,
    description: project.summary,
  }
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params
  const project = getProject(slug)

  if (!project) {
    notFound()
  }

  if (project.slug === "yisu-hotel-platform") {
    return (
      <>
        <Navigation />
        <HotelProjectCaseStudy />
        <Footer />
      </>
    )
  }

  const relatedExperience = project.relatedExperienceSlug
    ? experiences.find((experience) => experience.slug === project.relatedExperienceSlug)
    : undefined

  return (
    <>
      <Navigation />
      <DetailPage
        backHref="/#portfolio"
        backLabel="返回项目列表"
        eyebrow={project.tag}
        title={project.title}
        description={project.summary}
        stack={project.stack}
        sections={[
          {
            title: "项目摘要",
            bullets: project.highlights,
          },
          ...project.sections,
        ]}
        relation={
          relatedExperience
            ? {
                href: `/experience/${relatedExperience.slug}`,
                label: relatedExperience.company,
                description: relatedExperience.role,
              }
            : undefined
        }
      />
      <Footer />
    </>
  )
}
