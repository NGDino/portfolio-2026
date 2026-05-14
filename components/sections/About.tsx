import { skills } from "@/data/skills"
import { Badge } from "@/components/ui/badge"

export function About() {
  return (
    <section id="about" className="py-20" aria-labelledby="about-heading">
      <div className="container max-w-3xl">
        <h2 id="about-heading" className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-8">
          About
        </h2>

        <div className="flex flex-col gap-5 text-muted-foreground leading-relaxed">
          <p>
            I&apos;m a Solutions Architect with a full-stack engineering background and a focus on
            AI-augmented products. My work sits at the intersection of technical depth and customer
            impact — I spend as much time in codebases as I do in discovery calls, and I think that
            combination is where the most interesting problems live.
          </p>
          <p>
            Most recently at{" "}
            <a
              href="https://nostra.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground font-medium hover:text-primary transition-colors"
            >
              Nostra AI
            </a>
            , I architected and deployed AI-driven performance solutions for enterprise e-commerce
            brands, owning the full technical lifecycle from initial discovery through production
            rollout. Before that, I built customer-facing applications at Fisker and full-stack
            solutions across healthcare, logistics, and fintech at SPJ Solutions.
          </p>
          <p>
            I&apos;m drawn to roles where I can bring genuine engineering credibility to
            customer-facing work — Forward Deployed Engineer, Solutions Architect, or similar —
            and where AI is central to the product, not an afterthought. If that sounds like your
            team, I&apos;d like to talk.
          </p>
        </div>

        {/* Skills */}
        <div className="mt-12 flex flex-col gap-6">
          {skills.map((group) => (
            <div key={group.category} className="grid grid-cols-[140px_1fr] gap-4 items-start">
              <p className="text-xs font-medium text-muted-foreground pt-0.5">{group.category}</p>
              <div className="flex flex-wrap gap-1.5">
                {group.skills.map((skill) => (
                  <Badge key={skill} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
