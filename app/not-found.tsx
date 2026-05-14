import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="container max-w-3xl py-24 flex flex-col items-center text-center gap-4">
      <p className="text-6xl font-bold text-muted-foreground/30">404</p>
      <h1 className="text-xl font-semibold text-foreground">Page not found</h1>
      <p className="text-sm text-muted-foreground">
        This page doesn&apos;t exist yet.
      </p>
      <Button asChild variant="outline" size="sm" className="mt-2">
        <Link href="/">Back home</Link>
      </Button>
    </div>
  )
}
