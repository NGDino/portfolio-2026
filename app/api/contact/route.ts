import { NextRequest, NextResponse } from "next/server"
import { Resend } from "resend"
import { z } from "zod"

const contactSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  message: z.string().min(10),
})

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null)
  if (!body) {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 })
  }

  const parsed = contactSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid form data" }, { status: 422 })
  }

  const { name, email, message } = parsed.data
  const toEmail = process.env.CONTACT_EMAIL_TO ?? "me@neildino.tech"
  const resendKey = process.env.RESEND_API_KEY

  if (!resendKey) {
    console.error("RESEND_API_KEY is not set")
    return NextResponse.json({ error: "Server configuration error" }, { status: 500 })
  }

  const resend = new Resend(resendKey)

  try {
    // Email to Neil
    await resend.emails.send({
      from: "Portfolio Contact <noreply@neildino.tech>",
      to: toEmail,
      subject: `New contact from ${name}`,
      html: `
        <p><strong>From:</strong> ${name} &lt;${email}&gt;</p>
        <p><strong>Message:</strong></p>
        <p style="white-space:pre-wrap">${message.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</p>
      `,
    })

    // Auto-reply to sender
    await resend.emails.send({
      from: "Neil Dino <me@neildino.tech>",
      to: email,
      subject: "Got your message — talk soon",
      html: `
        <p>Hi ${name},</p>
        <p>Thanks for reaching out! I got your message and will get back to you within a few days.</p>
        <p>In the meantime, feel free to check out my projects at <a href="https://neildino.tech">neildino.tech</a>.</p>
        <p>— Neil</p>
      `,
    })

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error("Resend error:", err)
    return NextResponse.json({ error: "Failed to send message. Please try again." }, { status: 500 })
  }
}
