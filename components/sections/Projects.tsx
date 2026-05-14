import Link from "next/link"
import { projects } from "@/data/projects"
import { ProjectCard } from "@/components/cards/ProjectCard"
import { ArrowRight } from "lucide-react"

export function Projects() {
  return (
    <section id="projects" className="py-20" aria-labelledby="projects-heading">
      <div className="container max-w-3xl">
        <div className="flex items-baseline justify-between mb-8">
          <h2 id="projects-heading" className="text-xs font-semibold tracking-widest uppercase text-muted-foreground">
            Projects
          </h2>
        </div>

        <div className="flex flex-col gap-4">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
