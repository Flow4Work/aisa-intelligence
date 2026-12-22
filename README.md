# AIsa Intelligence

A data-backed growth workspace built for the **AIsa - Product Marketing Lead** role.

- Live demo: https://aisa-intelligence.vercel.app
- Job posting: https://aisa.one/join-us/product-marketing-lead

> Unofficial portfolio by Leo Park. Not affiliated with AIsa. Built from public data only; all figures are public estimates and observations collected on 2026-12-22.

## What's inside

| Section | Contents |
| --- | --- |
| Overview | Monthly traffic estimate (99.5K visits, +11.6% MoM) with channel mix and a competitive benchmark across web-data and AI-answers API providers (Apify, Firecrawl, Tavily, Exa, SerpApi, Bright Data, DataForSEO, Composio, Parallel, Crustdata) |
| Creator Scout | 91 YouTube creators scored for outreach fit, based on 1,085 sampled uploads |
| Growth Research | Search interest, market demand, channel opportunities and competitor intelligence built from the research snapshot (292 tracked keywords, 35 partners) |
| Plan | 90-day roadmap for the role in 20 tasks |

AIsa (aisa.one) is the resource layer for AI agents: companies, people, keywords, AI answers, listings and posts in one schema, each value labeled by source and paid per result.

The live demo is read-only: every visitor gets a viewer session, with no sign-in and no access code. English is the default language; Korean is a toggle.

## Stack

Next.js 16 (App Router) - React 19 - TypeScript - Tailwind CSS 4 - SQLite (node:sqlite)

## Run locally

```bash
npm install
npm run dev     # http://127.0.0.1:6120
```
The database snapshot used by the demo lives in `seed/workspace.sqlite`.

## Notes on data and credentials

- No API keys or credentials live in this repository. Deployment-only settings are documented in `.env.example` and are set through the deployment platform's environment variables.
- Personal contact fields are stripped from viewer responses and from the published seed; the public demo shows aggregate and company data and public channel statistics only.
- Every metric is a public estimate (public review platforms, YouTube public stats, traffic estimates) and is labelled as such in the UI.
- AI-assisted features (Leo chat, the daily summary, review judgement) are closed to visitors on the public demo and run only where a model key is configured server side.

Rules for AI agents working in this repository: see `AGENTS.md`.