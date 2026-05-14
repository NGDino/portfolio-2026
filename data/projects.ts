import { Project } from "./types"

export const projects: Project[] = [
  {
    slug: "audit-agent",
    title: "Audit Agent",
    tagline: "Lighthouse-powered performance audit agent built with Claude",
    description:
      "An agentic workflow that runs Lighthouse audits on any URL, interprets the results with Claude, and produces a prioritized remediation plan with code-level recommendations.",
    tech: ["Claude API", "Lighthouse", "Node.js", "TypeScript"],
    status: "in-progress",
    featured: true,
    date: "2024-11-01",
  },
  {
    slug: "voice-customer-support-agent",
    title: "Voice Customer Support Agent",
    tagline: "Real-time voice agent demo using Deepgram, ElevenLabs, and Claude",
    description:
      "A proof-of-concept voice agent that handles customer support calls end-to-end: transcribes speech with Deepgram, reasons with Claude, and responds in natural-sounding audio via ElevenLabs.",
    tech: ["Claude API", "Deepgram", "ElevenLabs", "WebSockets", "Node.js"],
    status: "in-progress",
    featured: true,
    date: "2024-12-01",
  },
  {
    slug: "customer-onboarding-copilot",
    title: "Customer Onboarding Co-pilot",
    tagline: "Agentic workflow assistant for accelerating customer onboarding",
    description:
      "An AI co-pilot that automates the repetitive steps of enterprise customer onboarding: gathering requirements, generating configuration templates, and drafting handoff documents.",
    tech: ["Claude API", "TypeScript", "Next.js", "Langchain"],
    status: "concept",
    featured: true,
    date: "2025-01-01",
  },
  {
    slug: "rag-over-documentation",
    title: "RAG over Documentation",
    tagline: "Production-grade retrieval-augmented generation demo",
    description:
      "A reference implementation of RAG that indexes product documentation and lets users ask natural-language questions, with source citations and streaming responses.",
    tech: ["Claude API", "Pinecone", "TypeScript", "Next.js"],
    status: "concept",
    date: "2025-02-01",
  },
  {
    slug: "eval-driven-agent-development",
    title: "Eval-Driven Agent Development",
    tagline: "Custom eval harness for measuring and improving agent reliability",
    description:
      "A lightweight framework for running structured evaluations against agentic LLM workflows, tracking pass rates over time, and catching regressions before deployment.",
    tech: ["Claude API", "TypeScript", "Vitest", "Node.js"],
    status: "concept",
    date: "2025-03-01",
  },
]

export const featuredProjects = projects.filter((p) => p.featured)
