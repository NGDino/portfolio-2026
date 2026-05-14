import { notFound } from "next/navigation"
import Link from "next/link"
import type { Metadata } from "next"
import { ArrowLeft } from "lucide-react"
import { getBlogPost, getBlogPosts } from "@/lib/mdx"
import { MDXRemote } from "@/components/MDXRemote"

type Props = { params: { slug: string } }

export async function generateStaticParams() {
  const posts = getBlogPosts()
  return posts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getBlogPost(params.slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.description,
  }
}

export default function BlogPostPage({ params }: Props) {
  const post = getBlogPost(params.slug)
  if (!post) notFound()

  return (
    <div className="container max-w-3xl py-12">
      <Link
        href="/blog"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-10"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        All posts
      </Link>

      <header className="mb-10">
        <p className="text-xs text-muted-foreground mb-2">{post.date}</p>
        <h1 className="text-3xl font-bold tracking-tight text-foreground mb-2">{post.title}</h1>
        {post.description && (
          <p className="text-lg text-muted-foreground">{post.description}</p>
        )}
      </header>

      <article className="prose prose-zinc dark:prose-invert max-w-none">
        <MDXRemote source={post.content} />
      </article>

      <div className="mt-16 pt-8 border-t border-border/60">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All posts
        </Link>
      </div>
    </div>
  )
}
