# AI Automation Agency — Architecture & Setup Guide

## System Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                    LEAD-TO-OFFER PIPELINE                       │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  [User] ──form──▶ [Next.js /api/leads]                          │
│                        │                                         │
│                    store in Supabase                             │
│                        │                                         │
│                   fire webhook ──▶ [n8n]                        │
│                                      │                          │
│                               [Claude Opus 4.6]                 │
│                               Adaptive Thinking                  │
│                               A/B/C Scoring                     │
│                                      │                          │
│                            ┌─────────┴──────────┐               │
│                           [A]       [B]          [C]            │
│                            │         │            │             │
│                        PDF offer  PDF offer   Nurture only      │
│                            │         │            │             │
│                         ───┴─────────┴────────────┘            │
│                                      │                          │
│                               send email (Resend)               │
│                               create CRM entry                  │
│                               schedule follow-ups               │
│                                      │                          │
│                               [callback to /api/webhooks/n8n]   │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

## Folder Structure

```
e:\Site_Automatisation\
│
├── apps/web/                         ← Next.js 15 App Router
│   ├── app/
│   │   ├── (marketing)/page.tsx      ← Landing page with form
│   │   ├── api/
│   │   │   ├── leads/route.ts        ← POST: lead capture
│   │   │   ├── pdf/route.ts          ← POST: generate PDF offer
│   │   │   └── webhooks/n8n/route.ts ← POST: n8n callbacks
│   │   ├── layout.tsx
│   │   └── globals.css
│   ├── components/
│   │   └── LeadForm.tsx              ← 3-step lead form
│   ├── lib/
│   │   ├── claude.ts                 ← Claude Opus 4.6 integration
│   │   ├── supabase.ts               ← DB client + CRUD helpers
│   │   ├── email.ts                  ← Resend email service
│   │   ├── pdf.ts                    ← Puppeteer PDF generation
│   │   └── security.ts              ← Rate limit, HMAC, validation
│   ├── types/lead.ts                 ← Shared TypeScript types
│   ├── .env.example                  ← Required environment vars
│   ├── Dockerfile                    ← Production container
│   └── package.json
│
├── supabase/
│   └── migrations/001_initial.sql   ← Full DB schema
│
├── n8n/
│   └── workflows/lead-automation.json  ← Workflow definition
│
└── docker/
    └── docker-compose.yml            ← n8n + PostgreSQL stack
```

## API Routes

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `POST` | `/api/leads` | None (rate-limited) | Capture lead from form |
| `GET` | `/api/leads` | Internal API key | List all leads |
| `POST` | `/api/pdf` | Internal API key | Generate PDF for lead |
| `POST` | `/api/webhooks/n8n` | HMAC signature | Receive n8n callbacks |

## Environment Variables

See [apps/web/.env.example](apps/web/.env.example) for all required variables.

**Critical:**
- `ANTHROPIC_API_KEY` — Claude Opus 4.6 access
- `SUPABASE_SERVICE_ROLE_KEY` — Server-side DB access (never expose to client)
- `N8N_WEBHOOK_SECRET` — HMAC secret shared between Next.js and n8n
- `APP_SECRET_KEY` — Protects internal API endpoints

## n8n Workflow Steps

```
1. Receive Webhook       ← POST from /api/leads (HMAC verified)
2. Verify Signature      ← HMAC-SHA256 validation
3. Set Status            ← Supabase: status = "analyzing"
4. Analyze with Claude   ← Opus 4.6, adaptive thinking
5. Parse Analysis        ← Extract JSON, validate category
6. Save Analysis         ← Supabase: store A/B/C + score
7. Route by Category     ← Switch: A → PDF, B → PDF, C → nurture
8. Generate PDF          ← Call /api/pdf (server-side Puppeteer)
9. Send Email            ← Resend (category-appropriate template)
10. Internal Alert       ← Email to sales team
11. Schedule Follow-ups  ← A: 2/5/10 days, B: 3/7 days
12. Update CRM           ← Supabase / Pipedrive / HubSpot
```

## Claude Prompt Templates

### Lead Analysis Prompt

```
System: "You are a senior business development analyst at an AI automation
agency in Germany. Categorize leads as A/B/C. Respond with JSON only."

User: "Analyze lead: [Company, Industry, Size, Goal, Pain Points, Budget]
Return: { category, score, reasoning, strengths, concerns,
          recommendedServices, estimatedProjectValue, urgency,
          followUpStrategy }"
```

### Offer Content Prompt

```
System: "You are a senior consultant. Write compelling offer descriptions
in professional German."

User: "Create offer for [Company] in [Industry]:
Goal: [automationGoal]
Services: [recommendedServices]
Return: { executiveSummary, serviceDescriptions[] }"
```

## Security Recommendations

### Authentication & Authorization
- [ ] All `/api/*` internal endpoints protected by `x-api-key` header
- [ ] n8n webhooks verified with HMAC-SHA256 signature
- [ ] Supabase Row Level Security (RLS) enabled on all tables
- [ ] `SUPABASE_SERVICE_ROLE_KEY` only used server-side (never in `NEXT_PUBLIC_*`)

### Rate Limiting
- [ ] IP-based rate limiting on `/api/leads` (10 req/min default)
- [ ] Honeypot field in lead form for bot detection
- [ ] For production: replace in-memory rate limiter with Redis/Upstash

### Input Validation
- [ ] Zod schema validation on all API inputs
- [ ] HTML escaping before PDF rendering (prevents XSS in PDFs)
- [ ] `path.basename()` sanitization on all file writes

### Infrastructure
- [ ] PostgreSQL not exposed to host — Docker internal network only
- [ ] n8n protected with basic auth (change default password!)
- [ ] Use HTTPS (Caddy or Cloudflare) in production
- [ ] Rotate API keys regularly (ANTHROPIC_API_KEY, Resend, etc.)

### Data & Privacy (GDPR)
- [ ] IP addresses stored in `leads` table — add retention policy
- [ ] Add consent checkbox to lead form before going live
- [ ] Create a privacy policy page
- [ ] Implement data deletion endpoint for DSGVO requests

## Quick Start

### 1. Install Dependencies
```bash
cd apps/web
npm install
cp .env.example .env.local
# Fill in .env.local with your credentials
```

### 2. Start n8n + PostgreSQL
```bash
cd docker
cp ../.env.example .env
docker-compose up -d
# n8n available at: http://localhost:5678
```

### 3. Set Up Supabase
```bash
# In Supabase dashboard → SQL Editor, run:
# supabase/migrations/001_initial.sql
#
# Then create the 'offers' storage bucket:
# Dashboard → Storage → Create bucket "offers" (private)
```

### 4. Import n8n Workflow
```
n8n UI → Workflows → Import → select n8n/workflows/lead-automation.json
Set credentials: ANTHROPIC_API_KEY, SUPABASE vars, etc.
Activate workflow
```

### 5. Start Development Server
```bash
cd apps/web
npm run dev
# App at: http://localhost:3000
```

## Production Deployment (Vercel + Docker)

```
Next.js app  → Vercel (vercel deploy)
n8n + DB     → Docker on VPS (docker-compose up -d)
Database     → Supabase Cloud (managed PostgreSQL)
Email        → Resend
PDF Storage  → Supabase Storage
```
