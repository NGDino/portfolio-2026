import Link from "next/link"
import { ArrowRight, ExternalLink, Github } from "lucide-react"
import { Project } from "@/data/types"
import { Badge } from "@/components/ui/badge"

interface ProjectCardProps {
  project: Project
}

const statusLabel: Record<Project["status"], string> = {
  live: "Live",
  "in-progress": "In Progress",
  concept: "Concept",
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { slug, title, tagline, description, githubUrl, deployedUrl, tech, status } = project

  return (
    <Link
      href={`/projects/${slug}`}
      className="group block rounded-lg border border-border/60 p-6 hover:border-border hover:bg-accent/30 transition-all duration-200"
    >
      <div className="flex items-start justify-between gap-4 mb-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-sm font-semibold text-foreground">{title}</h3>
            <Badge variant={status} className="flex-shrink-0">
              {statusLabel[status]}
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground">{tagline}</p>
        </div>
        <ArrowRight className="h-4 w-4 text-muted-foreground flex-shrink-0 mt-0.5 group-hover:text-foreground group-hover:translate-x-0.5 transition-all duration-200" />
      </div>

      <p className="text-sm text-muted-foreground leading-relaxed mb-4">{description}</p>

      <div className="flex items-center justify-between gap-4">
        <div className="flex flex-wrap gap-1.5">
          {tech.map((t) => (
            <Badge key={t} variant="secondary" className="text-xs">
              {t}
            </Badge>
          ))}
        </div>

        {/* Inline quick links — prevent propagation so card click still works */}
        <div className="flex items-center gap-2 flex-shrink-0">
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${title} on GitHub`}
              onClick={(e) => e.stopPropagation()}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <Github className="h-3.5 w-3.5" />
            </a>
          )}
          {deployedUrl && (
            <a
              href={deployedUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${title} live`}
              onClick={(e) => e.stopPropagation()}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </Link>
  )
}
