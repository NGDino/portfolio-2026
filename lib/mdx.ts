import fs from "fs"
import path from "path"
import matter from "gray-matter"

const contentDirectory = path.join(process.cwd(), "content")

export function getProjectContent(slug: string): string | null {
  const filePath = path.join(contentDirectory, "projects", `${slug}.mdx`)
  if (!fs.existsSync(filePath)) return null
  const file = fs.readFileSync(filePath, "utf8")
  const { content } = matter(file)
  return content
}

export function getBlogPosts() {
  const blogDir = path.join(contentDirectory, "blog")
  if (!fs.existsSync(blogDir)) return []

  const files = fs.readdirSync(blogDir).filter((f) => f.endsWith(".mdx"))

  const posts = files.map((filename) => {
    const slug = filename.replace(/\.mdx$/, "")
    const filePath = path.join(blogDir, filename)
    const file = fs.readFileSync(filePath, "utf8")
    const { data } = matter(file)
    return {
      slug,
      title: data.title ?? slug,
      description: data.description ?? "",
      date: data.date ?? "",
      published: data.published === true,
    }
  })

  return posts
    .filter((p) => p.published)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function hasBlogPosts(): boolean {
  return getBlogPosts().length > 0
}

export function getBlogPost(slug: string): {
  slug: string
  content: string
  title: string
  description: string
  date: string
  published: boolean
} | null {
  const filePath = path.join(contentDirectory, "blog", `${slug}.mdx`)
  if (!fs.existsSync(filePath)) return null
  const file = fs.readFileSync(filePath, "utf8")
  const { data, content } = matter(file)
  if (!data.published) return null
  return {
    slug,
    content,
    title: data.title ?? "",
    description: data.description ?? "",
    date: data.date ?? "",
    published: true,
  }
}
