import { Experience } from "@/data/types"
import { Badge } from "@/components/ui/badge"
import { MapPin } from "lucide-react"

interface ExperienceCardProps {
  experience: Experience
}

export function ExperienceCard({ experience }: ExperienceCardProps) {
  const { title, company, companyUrl, location, startDate, endDate, context, bullets, tech } = experience

  return (
    <div className="group relative grid grid-cols-1 md:grid-cols-[200px_1fr] gap-4 md:gap-8 py-8 border-t border-border/60 first:border-t-0">
      {/* Date + meta column */}
      <div className="flex flex-col gap-1">
        <p className="text-xs text-muted-foreground tabular-nums">
          {startDate} – {endDate}
        </p>
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <MapPin className="h-3 w-3 flex-shrink-0" />
          <span>{location}</span>
        </div>
      </div>

      {/* Content column */}
      <div className="flex flex-col gap-3">
        <div>
          <h3 className="text-sm font-semibold text-foreground leading-snug">{title}</h3>
          {companyUrl ? (
            <a
              href={companyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-primary hover:underline"
            >
              {company}
            </a>
          ) : (
            <p className="text-sm text-primary">{company}</p>
          )}
          {context && <p className="mt-1 text-xs italic text-muted-foreground">{context}</p>}
        </div>

        <ul className="flex flex-col gap-1.5">
          {bullets.map((bullet, i) => (
            <li key={i} className="flex gap-2 text-sm text-muted-foreground leading-relaxed">
              <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-muted-foreground/50" aria-hidden />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        {tech && tech.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {tech.map((t) => (
              <Badge key={t} variant="secondary" className="text-xs">
                {t}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
