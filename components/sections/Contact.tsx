"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { CheckCircle, Loader2 } from "lucide-react"

const contactSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Enter a valid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
  website: z.string().max(0, ""), // honeypot
})

type ContactFormValues = z.infer<typeof contactSchema>

export function Contact() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [errorMessage, setErrorMessage] = useState("")

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactFormValues) => {
    if (data.website) return // honeypot triggered
    setStatus("loading")
    setErrorMessage("")

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: data.name, email: data.email, message: data.message }),
      })

      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw new Error(body.error ?? "Something went wrong. Please try again.")
      }

      setStatus("success")
      reset()
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong.")
      setStatus("error")
    }
  }

  return (
    <section id="contact" className="py-20" aria-labelledby="contact-heading">
      <div className="container max-w-3xl">
        <h2 id="contact-heading" className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-8">
          Contact
        </h2>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Have an interesting problem? Exploring a new role? Want to nerd out about AI agents?
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Drop me a message and I&apos;ll get back to you within a couple of days.
            </p>
            <p className="mt-4 text-sm">
              <a
                href="mailto:me@neildino.tech"
                className="text-primary hover:underline underline-offset-4"
              >
                me@neildino.tech
              </a>
            </p>
          </div>

          <div>
            {status === "success" ? (
              <div className="flex flex-col items-center justify-center gap-3 py-12 text-center">
                <CheckCircle className="h-8 w-8 text-emerald-500" />
                <p className="text-sm font-medium text-foreground">Message sent!</p>
                <p className="text-sm text-muted-foreground">
                  I&apos;ll reply to you within a few days.
                </p>
                <Button
                  variant="ghost"
                  size="sm"
                  className="mt-2"
                  onClick={() => setStatus("idle")}
                >
                  Send another
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
                {/* Honeypot */}
                <input
                  type="text"
                  {...register("website")}
                  aria-hidden="true"
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                />

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    placeholder="Your name"
                    aria-invalid={!!errors.name}
                    {...register("name")}
                  />
                  {errors.name && (
                    <p className="text-xs text-destructive" role="alert">{errors.name.message}</p>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    aria-invalid={!!errors.email}
                    {...register("email")}
                  />
                  {errors.email && (
                    <p className="text-xs text-destructive" role="alert">{errors.email.message}</p>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    placeholder="What's on your mind?"
                    rows={5}
                    aria-invalid={!!errors.message}
                    {...register("message")}
                  />
                  {errors.message && (
                    <p className="text-xs text-destructive" role="alert">{errors.message.message}</p>
                  )}
                </div>

                {status === "error" && (
                  <p className="text-xs text-destructive" role="alert">{errorMessage}</p>
                )}

                <Button type="submit" disabled={status === "loading"} className="w-full sm:w-auto">
                  {status === "loading" && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Send Message
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
