import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, ExternalLink, Github, Play } from "lucide-react"
import type { Metadata } from "next"
import { projects } from "@/data/projects"
import { getProjectContent } from "@/lib/mdx"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MDXRemote } from "@/components/MDXRemote"

type Props = { params: { slug: string } }

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = projects.find((p) => p.slug === params.slug)
  if (!project) return {}
  return {
    title: project.title,
    description: project.description,
  }
}

const statusLabel: Record<string, string> = {
  live: "Live",
  "in-progress": "In Progress",
  concept: "Concept",
}

export default function ProjectPage({ params }: Props) {
  const project = projects.find((p) => p.slug === params.slug)
  if (!project) notFound()

  const content = getProjectContent(params.slug)

  return (
    <div className="container max-w-3xl py-12">
      {/* Back link */}
      <Link
        href="/#projects"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-10"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        All projects
      </Link>

      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-wrap items-center gap-2 mb-2">
          <Badge variant={project.status as "live" | "in-progress" | "concept"}>
            {statusLabel[project.status]}
          </Badge>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-2">
          {project.title}
        </h1>
        <p className="text-lg text-muted-foreground">{project.tagline}</p>
      </div>

      {/* Tech tags */}
      <div className="flex flex-wrap gap-1.5 mb-8">
        {project.tech.map((t) => (
          <Badge key={t} variant="secondary">
            {t}
          </Badge>
        ))}
      </div>

      {/* Action buttons — only render if the field exists */}
      {(project.deployedUrl || project.githubUrl || project.videoUrl) && (
        <div className="flex flex-wrap gap-3 mb-10 pb-10 border-b border-border/60">
          {project.deployedUrl && (
            <Button asChild size="sm">
              <a href={project.deployedUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-2 h-3.5 w-3.5" />
                View Live Demo
              </a>
            </Button>
          )}
          {project.githubUrl && (
            <Button asChild variant="outline" size="sm">
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                <Github className="mr-2 h-3.5 w-3.5" />
                View on GitHub
              </a>
            </Button>
          )}
          {project.videoUrl && (
            <Button asChild variant="outline" size="sm">
              <a href={project.videoUrl} target="_blank" rel="noopener noreferrer">
                <Play className="mr-2 h-3.5 w-3.5" />
                Watch Walkthrough
              </a>
            </Button>
          )}
        </div>
      )}

      {/* Embedded video */}
      {project.videoUrl && (
        <div className="mb-10 aspect-video w-full overflow-hidden rounded-lg border border-border/60">
          <iframe
            src={project.videoUrl}
            title={`${project.title} walkthrough`}
            className="h-full w-full"
            allowFullScreen
          />
        </div>
      )}

      {/* MDX content */}
      {content ? (
        <article className="prose prose-zinc dark:prose-invert max-w-none">
          <MDXRemote source={content} />
        </article>
      ) : (
        <p className="text-muted-foreground italic">Content coming soon.</p>
      )}

      {/* Back link bottom */}
      <div className="mt-16 pt-8 border-t border-border/60">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All projects
        </Link>
      </div>
    </div>
  )
}
