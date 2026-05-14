export type Experience = {
  id: string
  title: string
  company: string
  companyUrl?: string
  location: string
  startDate: string
  endDate: string | "Present"
  context?: string
  bullets: string[]
  tech?: string[]
}

export type Project = {
  slug: string
  title: string
  tagline: string
  description: string
  image?: string
  videoUrl?: string
  deployedUrl?: string
  githubUrl?: string
  tech: string[]
  status: "live" | "in-progress" | "concept"
  featured?: boolean
  date: string
}

export type SkillGroup = {
  category: string
  skills: string[]
}

export type BlogPost = {
  slug: string
  title: string
  description: string
  date: string
  published: boolean
}
