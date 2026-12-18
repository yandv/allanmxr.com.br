---
title: EHCloset
role: Creator & Full Stack Engineer
period: '2026, in production'
summary: "Production fashion affiliate catalog, mobile-first admin, WhatsApp bot and stock monitor running live with 1,460+ active items and 41 curated outfits."
order: 4
stack: [TypeScript, React 19, Vite, TanStack Router, TanStack Query, nuqs, Tailwind CSS, Cloudflare Workers, Durable Objects, D1, KV, R2, WhatsApp Cloud API, Playwright]
links:
  - href: https://www.ehcloset.com
    label: Visit EHCloset
resume:
  summary: "Production fashion affiliate platform (1,460+ active items, 41 looks): two React 19 + Vite SPAs with TanStack Query (IndexedDB cache + ETag 304) and 150 KB gzip bundle budget, 4 Cloudflare Workers (D1, KV, R2), WhatsApp bot with Durable Objects, LLM enrichment, VPS stock monitor and Playwright E2E tests."
  order: 0
---

## The problem

Fashion creators working with affiliate programs (Nike, Renner, Riachuelo, C&A) waste hours logging into multiple dashboards just to generate links, and then deal with broken or out-of-stock links without warning. On the audience side, people arriving from an Instagram bio want to filter pieces by store, color, size or category immediately instead of digging through story highlights.

**EHCloset** solves both sides in one production system: a WhatsApp bot that turns pasted URLs into affiliate links and feeds the catalog automatically, a fast public storefront at `www.ehcloset.com` (currently 1,460+ active items, 324 ended items and 41 outfits) and a mobile-first internal admin at `admin.ehcloset.com` for managing items, outfits, video scripts, stock alerts, clicks and sales.

## High-level architecture

- **Public storefront (`ehl-closet`, `www.ehcloset.com`):** React 19, Vite, TanStack Router and `nuqs` SPA where filter state lives in the URL. Client-side instant search understands store, category, gender, plurals and similar colors, ranking by relevance. An edge Worker injects per-route titles, structured data and `/llms.txt` from the JSON published in R2 while static assets bypass Worker invocations.
- **Internal admin (`ehl-admin`, `admin.ehcloset.com`):** separate SPA designed mobile-first (390 px viewport, 44 px touch targets, bottom sheets on mobile and dialogs/drawers on desktop). Built on TanStack Query with 7-day IndexedDB persistence, `If-None-Match` (304) revalidation and per-entity mutation queues to prevent race conditions.
- **WhatsApp bot (`bot-afiliados`):** Meta Cloud API webhook on Cloudflare Workers. Builds Awin affiliate links locally with zero network calls, integrates the C&A API, runs an LLM enrichment cascade (Anthropic) to rewrite product names and batches large jobs in Durable Objects with alarms so long runs never time out.
- **API, redirects and crons (`ehl-site`):** three-layer `/p/{id}` redirect (in-memory memo, KV and D1 fallback), Google Sign-In authenticated JSON API on the same host as the admin (same-origin cookies, no CORS), daily click rollups and hourly Awin sales sync.
- **VPS monitor and sales sync:** checks every product page twice a day (and every 10 minutes for priority rechecks), sends WhatsApp stock alerts and syncs C&A sales every 3 hours.

## Architecture decisions

- **Separate builds and Workers with enforced bundle budgets.** Storefront and admin compile in separate Vite passes so internal code never leaks into the public bundle. A build script enforces a hard gzip budget (150 KB storefront, 155 KB admin).
- **Service binding with graceful fallback.** The bot writes to the catalog through a Cloudflare `CATALOG` service binding instead of the public internet. If the catalog is slow (>3 s) or unavailable, the bot falls back to the raw affiliate link for that item.
- **Offline-first cache with schema hashing.** The admin catalog persists in IndexedDB keyed by API schema hash; reloads render instantly while revalidating in the background via ETag/304.
- **Mobile-first offline E2E tests.** Playwright runs every critical flow on iPhone 13 and Pixel 7 profiles before desktop, with fully mocked network calls against both Workers running locally via `wrangler dev`.
