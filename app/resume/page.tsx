import type { Metadata } from "next"
import Link from "next/link"
import { Download, MapPin, Mail, Globe, Github, Linkedin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { experience } from "@/data/experience"
import { skills } from "@/data/skills"

export const metadata: Metadata = {
  title: "Resume",
  description: "Neil Dino — Solutions Architect and Forward Deployed Engineer",
}

export default function ResumePage() {
  return (
    <div className="container max-w-3xl py-12">
      {/* Download button */}
      <div className="flex justify-end mb-8 print:hidden">
        <Button asChild>
          <a href="/resume.pdf" download aria-label="Download resume as PDF">
            <Download className="mr-2 h-4 w-4" />
            Download PDF
          </a>
        </Button>
      </div>

      {/* Header */}
      <div className="mb-10 pb-8 border-b border-border/60">
        <h1 className="text-3xl font-bold tracking-tight text-foreground mb-1">Neil Dino</h1>
        <p className="text-muted-foreground mb-4">Solutions Architect · Forward Deployed Engineer</p>

        <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5" /> Remote
          </span>
          <a href="mailto:me@neildino.tech" className="flex items-center gap-1.5 hover:text-foreground transition-colors">
            <Mail className="h-3.5 w-3.5" /> me@neildino.tech
          </a>
          <a href="https://neildino.tech" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-foreground transition-colors">
            <Globe className="h-3.5 w-3.5" /> neildino.tech
          </a>
          <a href="https://github.com/ngdino" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-foreground transition-colors">
            <Github className="h-3.5 w-3.5" /> github.com/ngdino
          </a>
          <a href="https://www.linkedin.com/in/neildino" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-foreground transition-colors">
            <Linkedin className="h-3.5 w-3.5" /> linkedin.com/in/neildino
          </a>
        </div>
      </div>

      {/* Summary */}
      <section className="mb-10" aria-labelledby="resume-summary">
        <h2 id="resume-summary" className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-4">
          Summary
        </h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Solutions Architect with a full-stack engineering background and deep focus on AI-augmented
          products. Experienced owning the full technical lifecycle from customer discovery through
          production rollout. Equally comfortable in a codebase and on a customer call. Seeking
          Forward Deployed Engineer or Solutions Architect roles at AI-native companies.
        </p>
      </section>

      {/* Skills */}
      <section className="mb-10" aria-labelledby="resume-skills">
        <h2 id="resume-skills" className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-4">
          Skills
        </h2>
        <div className="flex flex-col gap-3">
          {skills.map((group) => (
            <div key={group.category} className="grid grid-cols-[140px_1fr] gap-3 items-start text-sm">
              <span className="text-muted-foreground">{group.category}</span>
              <span className="text-foreground">{group.skills.join(", ")}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="mb-10" aria-labelledby="resume-experience">
        <h2 id="resume-experience" className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-6">
          Experience
        </h2>
        <div className="flex flex-col gap-8">
          {experience.map((exp) => (
            <div key={exp.id}>
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-0.5 mb-1.5">
                <div>
                  <h3 className="text-sm font-semibold text-foreground">{exp.title}</h3>
                  <p className="text-sm text-primary">{exp.company}</p>
                </div>
                <div className="text-xs text-muted-foreground sm:text-right flex-shrink-0">
                  <p>{exp.startDate} – {exp.endDate}</p>
                  <p>{exp.location}</p>
                </div>
              </div>
              {exp.context && (
                <p className="text-xs italic text-muted-foreground mb-2">{exp.context}</p>
              )}
              <ul className="flex flex-col gap-1">
                {exp.bullets.map((bullet, i) => (
                  <li key={i} className="flex gap-2 text-sm text-muted-foreground">
                    <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-muted-foreground/50" aria-hidden />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <div className="pt-8 print:hidden">
        <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
          ← Back to portfolio
        </Link>
      </div>
    </div>
  )
}
