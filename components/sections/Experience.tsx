import { experience } from "@/data/experience"
import { ExperienceCard } from "@/components/cards/ExperienceCard"

export function Experience() {
  return (
    <section id="experience" className="py-20" aria-labelledby="experience-heading">
      <div className="container max-w-3xl">
        <h2 id="experience-heading" className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-8">
          Experience
        </h2>

        <div role="list">
          {experience.map((exp) => (
            <div key={exp.id} role="listitem">
              <ExperienceCard experience={exp} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
