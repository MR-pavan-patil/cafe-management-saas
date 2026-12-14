# CafeSaaS — Cafe Management Platform

Multi-tenant Cafe Management SaaS (Next.js + TypeScript + Tailwind).

## Status

- **Part 1** — Foundation, premium UI, auth UI, Super Admin + Cafe Admin dashboards, mock data
- **Part 2** — Core operations: Live Floor, sessions + real timer, menu, orders, billing, invoices (localStorage)

## Tech Stack

- Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Lucide · Recharts

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Demo Login

1. Go to `/login`
2. Enter any email/password → Sign in
3. Choose **Super Admin** or **Cafe Admin** (Urban Brew Cafe)

## Part 2 — Core Operations

Local persistence key: `cafe_saas_ops_v1`

### Cafe Admin flows

1. **Cabins & Tables** — Create/edit spaces with **per-space** hourly rates  
2. **Live Floor** — Start session → live `HH:MM:SS` timer (from start timestamp) → Add Order → Bill → Complete & Pay  
3. **Menu** — Categories + items; price changes do not alter past order lines  
4. **Orders** — Multi-order per session; status workflow  
5. **Billing** — Active bills, invoices, session history, print invoice  

### Architecture

```
src/lib/billing.ts              # usage charge, tax, timer math
src/lib/cafe-repository.ts      # localStorage CRUD + business rules
src/context/cafe-operations-context.tsx
src/hooks/useSessionTimer.ts    # refresh-safe timer
```

Rate and order line prices are **snapshotted** so later menu/space edits never rewrite history.

## Structure

```
src/app/(auth)/login
src/app/(super-admin)/...     # Platform admin
src/app/(cafe-admin)/cafe/... # Cafe operations
src/components/
src/data/mock.ts
src/types/
```

## License

Private project.
