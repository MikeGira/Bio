# MikeGira Portfolio (Bio) — Project CLAUDE.md
# GitHub repo: https://github.com/MikeGira/Bio

## ⚠ CANONICAL WORKING COPY — read before touching this project

**The one and only working copy is `D:\Projects\mike_gira bio\Final_V`.** That is this directory. It is
the git repo (remote `MikeGira/Bio`), it holds the `.vercel` project link and `.env.local`, and it is
where Mike always starts Bio sessions.

**Never clone a second copy elsewhere.** On 2026-07-28 a session ran `git rev-parse` in the *parent*
folder `D:\Projects\mike_gira bio`, saw it fail, concluded this subfolder was "an old scratch workspace
not connected to git or Vercel", and cloned a duplicate to `D:\Projects\Bio`. Fixes were then pushed from
the duplicate, leaving this copy stranded on a stale branch and one edit away from reverting a live
integrity fix. The duplicate has since been deleted.

**The rule that prevents it: a failed check in a parent directory says nothing about a child.** Verify
the exact path (`Test-Path "<path>\.git"`, or `git -C "<path>" rev-parse --show-toplevel`) before
concluding where a repo lives. The sibling folders here (`V1`, `V2_RH_MKNZ`, `V3_n8n`, `V4_n8n`) really
are old scratch versions and are not git repos — which is exactly why the parent folder is not one, and
why the parent's failure is misleading rather than informative.
# This is Mike's ONLY fully working, deployed, production project.
# Treat it as the gold standard reference for ALL other projects.

## PROJECT OVERVIEW
A full-stack professional portfolio PWA for Michael Twagirayezu.
- **Live URL**: https://bio-two-eta.vercel.app (or custom domain if configured)
- **GitHub**: https://github.com/MikeGira/Bio
- **Hosting**: Vercel (static frontend + serverless functions)
- **AI Assistant**: Phoenix AI — powered by Claude (claude-sonnet-4-6)

## TECH STACK
| Layer | Technology |
|-------|------------|
| Frontend | Vanilla HTML5, CSS3, JavaScript ES2022+ (zero npm dependencies) |
| Backend | Vercel Serverless Functions (Node.js, /api/ folder) |
| AI Model | Anthropic Claude claude-sonnet-4-6 |
| AI Proxy | api/chat.js — forces model, hides key, controls CORS |
| Database | Supabase (PostgreSQL + REST API + Row Level Security) |
| Email | Resend API (transactional email) |
| Contact Form | /api/db: Supabase storage + Resend notification (Formspree removed 2026-11-28) |
| Hosting | Vercel Free Hobby plan |
| CI/CD | GitHub Actions (Gitleaks + CodeQL + Vercel smoke test) |
| PWA | Service Worker + Web App Manifest |
| Secrets | Vercel Environment Variables (never in code) |

## FILE STRUCTURE
```
Bio/
├── index.html               # Main PWA — all UI and frontend logic
├── blog.html                # Blog page
├── analytics.html           # Analytics dashboard (password protected)
├── manifest.json            # PWA installability
├── sw.js                    # Service Worker (offline caching)
├── api/
│   ├── chat.js              # Anthropic API proxy — model forced, key hidden
│   ├── blog-feed.js         # Curated blog feed — real RSS headlines + 1 Claude call/day, cached in Supabase (blog_feed_cache)
│   ├── db.js                # Supabase proxy + Resend email
│   ├── analytics-auth.js    # Server-side analytics password verification
│   └── send-digest.js       # Email digest sender (cron/manual trigger)
├── schema.sql               # PostgreSQL schema — RLS, indexes
├── .github/workflows/
│   ├── deploy.yml           # CI/CD: Gitleaks + CodeQL + Vercel smoke test
│   ├── site-health.yml      # Scheduled prod probes (6h) — uptime, headers, API; deduped issue on failure
│   ├── monthly-digest.yml   # Sends subscriber digest on the 1st (needs ANALYTICS_PASSWORD repo secret)
│   ├── workflow-health.yml  # Auto-heals disabled/stale scheduled workflows daily
│   ├── workflow-lint.yml    # zizmor gate on workflow changes
│   └── ai-audit.yml         # Phoenix prompt audit + code quality + Semgrep
├── vercel.json              # Vercel config — routes, security headers
├── DEPLOY.md                # Step-by-step deployment guide
└── README.md
```

## ENVIRONMENT VARIABLES (all in Vercel Dashboard — never commit)
| Variable | Purpose |
|----------|---------|
| ANTHROPIC_API_KEY | Claude API — Phoenix AI assistant |
| SUPABASE_URL | Supabase project URL |
| SUPABASE_SERVICE_KEY | Supabase service role key (server-side only) |
| RESEND_API_KEY | Resend email API (Sending Access only) |
| SITE_URL | Vercel deployment URL (for CORS) |
| ANALYTICS_PASSWORD | Password for analytics dashboard |
| NOTIFY_EMAIL | Where contact/subscribe emails are sent |

After adding/changing any env var: Vercel → Deployments → Redeploy

## WHY THIS IS THE GOLD STANDARD
- Zero npm dependencies — nothing to break, nothing to audit
- Serverless functions = no server to crash or maintain
- Vercel handles HTTPS, CDN, scaling automatically
- Supabase RLS = database-level security (not just app-level)
- Gitleaks in CI/CD blocks secret commits before they reach GitHub
- All secrets in Vercel dashboard — never in code, never in git history
- GitHub import → Vercel auto-deploy: push to main = live in 60 seconds

## PROVEN PATTERNS — USE THESE IN NEW PROJECTS

### Serverless Proxy Pattern (protects API keys)
The `api/chat.js` file is the key pattern. Frontend never has the API key.
All Claude calls go: Frontend → Vercel Function → Anthropic API → back.
The function forces the model (`claude-sonnet-4-6`), validates input, controls CORS, and hides the key.
Copy this pattern for ANY project that needs to call an external API securely.

### Supabase + RLS Pattern
Supabase Row Level Security means even if someone gets the anon key,
they can only see rows they're allowed to see. The schema.sql has the RLS policies.
Copy this for any project using Supabase.

### Vercel CI/CD Pattern
The deploy.yml runs Gitleaks (secret scanning) and CodeQL (code security analysis)
before every deploy. If a secret is accidentally in the code, the deploy is blocked.
Copy this workflow to every new project that deploys to Vercel.

### Zero-Dependency Pattern
The portfolio has zero npm dependencies. Everything is vanilla JS, CSS, HTML.
This means: no supply chain attacks, no broken installs, no node_modules to manage.
For frontend-heavy projects, try to maintain zero dependencies before adding any.

## LOCAL DEVELOPMENT
```bash
git clone https://github.com/MikeGira/Bio.git
cd Bio
# Option A: VS Code Live Server (right-click index.html)
# Option B: python3 -m http.server 5500

# NOTE: Phoenix AI, database, and email require Vercel serverless functions.
# They will NOT work in local preview — deploy to Vercel for full functionality.
# For local API testing, use: vercel dev (requires Vercel CLI)
```

## DEPLOYMENT
```bash
# Auto-deploy: push to main branch → Vercel deploys automatically
git add . && git commit -m "feat: description" && git push

# Manual deploy:
vercel --prod

# Check deployment status:
# Vercel Dashboard → your project → Deployments tab
```

## POST-PUSH MONITORING — /loop patterns

After any `git push`, use `/loop` to watch until everything is green:

```
# Full health check (site + CI + CodeQL) — runs every 30s until you stop it
/loop 30s ! bash scripts/check-deploy.sh

# Lightweight: just watch CI status
/loop 30s gh run list --repo MikeGira/Bio --limit 1 --json status,conclusion,displayTitle

# Watch code scanning until alerts close after a security fix
/loop 60s gh api repos/MikeGira/Bio/code-scanning/alerts?state=open | jq length
```

Stop the loop at any time by typing any message.

`scripts/check-deploy.sh` reports three things per tick in one line:
- Live site HTTP status + CORS origin header on `/api/chat`
- Latest GitHub Actions run status (in_progress / success / failure)
- Open CodeQL code-scanning alert count

## UPDATING CONTENT
When adding new skills, projects, or experience to the portfolio:
1. Edit the relevant section in index.html
2. Update the Phoenix AI system prompt in api/chat.js so it knows about the new content
3. Commit and push — Vercel auto-deploys
4. Verify the live URL shows the changes (~60 seconds after push)

## SUPABASE SCHEMA (4 tables)
- contact_submissions — contact form entries
- subscribers — newsletter/update subscribers
- analytics_events — page/feature usage tracking
- (check schema.sql for the 4th table and full RLS policies)

## WHY VERCEL + SUPABASE > REPLIT + FIREBASE (for this type of project)
- Vercel: zero config, auto HTTPS, auto CDN, env vars built in, instant deploy from GitHub
- Supabase: PostgreSQL (real SQL, not NoSQL), RLS built in, generous free tier, easy dashboard
- No server process to crash, restart, or babysit
- No exposeLocalhost hacks needed
- Works on iPhone and Android out of the box
- Free tier is genuinely production-capable for personal/small projects
