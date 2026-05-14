import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { ThemeProvider } from "next-themes"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import "./globals.css"

export const metadata: Metadata = {
  title: {
    default: "Neil Dino — Solutions Architect",
    template: "%s | Neil Dino",
  },
  description:
    "Solutions Architect and Forward Deployed Engineer with a full-stack background. Specializing in AI-augmented products and customer-facing technical work.",
  metadataBase: new URL("https://neildino.tech"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://neildino.tech",
    siteName: "Neil Dino",
    title: "Neil Dino — Solutions Architect",
    description:
      "Solutions Architect and Forward Deployed Engineer with a full-stack background. Specializing in AI-augmented products and customer-facing technical work.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Neil Dino — Solutions Architect",
    description:
      "Solutions Architect and Forward Deployed Engineer with a full-stack background. Specializing in AI-augmented products and customer-facing technical work.",
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="font-sans antialiased min-h-screen">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
