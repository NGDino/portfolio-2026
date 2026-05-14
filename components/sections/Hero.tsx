import Link from "next/link"
import { ArrowRight, Download } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="pt-24 pb-20 md:pt-36 md:pb-28" aria-label="Introduction">
      <div className="container max-w-3xl">
        <div className="flex flex-col gap-6">
          <div>
            <p className="text-sm font-medium text-primary mb-2 tracking-wide uppercase">
              Solutions Architect · Forward Deployed Engineer
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground text-balance">
              Neil Dino
            </h1>
          </div>

          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl text-balance">
            I help engineering-led companies close the gap between what their AI can do and what
            their customers actually experience. Technical enough to build, customer-focused
            enough to ship what matters.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Button asChild>
              <Link href="/#projects">
                View Projects
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/#contact">
                Get in Touch
              </Link>
            </Button>
            <Button variant="ghost" asChild>
              <a href="/resume.pdf" download aria-label="Download resume PDF">
                <Download className="mr-2 h-4 w-4" />
                Resume
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
