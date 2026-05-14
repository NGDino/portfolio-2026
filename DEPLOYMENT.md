# Deployment Guide

## Prerequisites
- [Vercel account](https://vercel.com) (free tier works)
- [Resend account](https://resend.com) (free tier: 3,000 emails/month)
- Domain `neildino.tech` pointed to Vercel

## Steps

### 1. Push to GitHub
```bash
git init
git add .
git commit -m "Initial portfolio"
git remote add origin https://github.com/ngdino/<repo-name>.git
git push -u origin main
```

### 2. Import to Vercel
1. Go to vercel.com → New Project → Import from GitHub
2. Select the repo, framework auto-detects as Next.js
3. Add environment variables before deploying:
   - `RESEND_API_KEY` — from resend.com/api-keys
   - `CONTACT_EMAIL_TO` — `me@neildino.tech`

### 3. Set up Resend domain
1. In Resend dashboard → Domains → Add `neildino.tech`
2. Add the DNS records Resend provides (SPF, DKIM)
3. Verify the domain (takes a few minutes after DNS propagates)

### 4. Add resume PDF
- Place your resume at `public/resume.pdf`
- It will be available at `https://neildino.tech/resume.pdf`

### 5. Connect custom domain in Vercel
1. Vercel project → Settings → Domains → Add `neildino.tech`
2. Update nameservers or add A/CNAME records as instructed

## V2 Roadmap (not yet built)

### AI Chatbot
- Add `/app/api/chat/route.ts` using the Anthropic SDK
- Seed the system prompt with Neil's bio, projects, and experience
- Mount `<ChatWidget />` in `app/layout.tsx` (see comment there)
- Suggested model: `claude-opus-4-7` with streaming

### Blog
- Add `.mdx` files to `/content/blog/` with `published: true` in frontmatter
- The `/blog` route auto-activates and appears in the navbar

### Analytics
- `npm install @vercel/analytics`
- Add `<Analytics />` to `app/layout.tsx`
