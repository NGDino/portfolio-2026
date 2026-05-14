import { notFound } from "next/navigation"
import Link from "next/link"
import type { Metadata } from "next"
import { getBlogPosts, hasBlogPosts } from "@/lib/mdx"
import { ArrowRight } from "lucide-react"

export const metadata: Metadata = {
  title: "Blog",
  description: "Writing on AI, engineering, and customer-facing technical work.",
}

export default function BlogIndexPage() {
  if (!hasBlogPosts()) notFound()

  const posts = getBlogPosts()

  return (
    <div className="container max-w-3xl py-12">
      <h1 className="text-2xl font-bold tracking-tight text-foreground mb-2">Blog</h1>
      <p className="text-muted-foreground mb-10">
        Writing on AI, engineering, and customer-facing technical work.
      </p>

      <div className="flex flex-col divide-y divide-border/60">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group flex items-start justify-between gap-4 py-5 hover:text-foreground transition-colors"
          >
            <div>
              <p className="text-xs text-muted-foreground mb-1">{post.date}</p>
              <h2 className="text-sm font-semibold text-foreground">{post.title}</h2>
              {post.description && (
                <p className="text-sm text-muted-foreground mt-1">{post.description}</p>
              )}
            </div>
            <ArrowRight className="h-4 w-4 mt-1 flex-shrink-0 text-muted-foreground group-hover:text-foreground group-hover:translate-x-0.5 transition-all" />
          </Link>
        ))}
      </div>
    </div>
  )
}
