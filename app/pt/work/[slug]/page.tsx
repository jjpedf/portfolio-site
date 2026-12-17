import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import CasePage from '@/components/work/CasePage'
import { getProject, getShots, projects } from '@/content/projects'
import { buildMetadata } from '@/lib/metadata'
import { site } from '@/lib/site'

const lang = 'pt' as const

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) return {}
  return buildMetadata({
    lang,
    title: `${project.title} — ${site.name}`,
    description: project.tagline[lang],
    path: `/work/${project.slug}`,
    image: getShots(project, lang).cover?.src,
  })
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()
  return <CasePage lang={lang} project={project} />
}
