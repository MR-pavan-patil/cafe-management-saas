# CafeSaaS — Cafe Management Platform (Part 1)

Production-ready multi-tenant Cafe Management SaaS frontend.

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS 4
- Lucide React
- Recharts
- Mock data (ready for Supabase integration)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Demo Login

1. Go to `/login`
2. Enter any email/password and sign in
3. Select a role:
   - **Super Admin** — Platform management
   - **Cafe Admin** — Urban Brew Cafe operations

## Structure

```
src/
  app/
    (auth)/login          # Login + demo role selector
    (super-admin)/        # Super Admin routes (/dashboard, /cafes, ...)
    (cafe-admin)/cafe/    # Cafe Admin routes (/cafe/dashboard, ...)
  components/
    ui/                   # Reusable UI primitives
    layout/               # Sidebar, Header, DashboardLayout
  data/mock.ts            # All mock data
  types/index.ts          # TypeScript interfaces
  lib/                    # Utils + Auth context
```

## Features (Part 1)

### Super Admin
- Dashboard with KPIs, charts, recent cafes, activity
- Cafes list with search/filters/actions
- Add New Cafe form
- Cafe detail page
- Subscriptions management
- Plans cards
- Platform users, notifications, activity logs, settings

### Cafe Admin (Urban Brew Cafe)
- Dashboard with KPIs, sales chart, active sessions, recent orders
- Live Floor with real-time space status
- Cabins & Tables management (individual hourly pricing)
- Menu management (categories + items)
- Orders with status workflow
- Billing / pending bills
- Staff, Expenses, Reports
- Notifications
- Cafe Settings

## Multi-tenancy Ready

All types and mock data include `cafe_id`. Auth context is structured for easy Supabase Auth + RLS swap-in.

## Design System

White minimal SaaS — soft off-white backgrounds, white cards, thin borders, soft shadows, indigo accent, generous whitespace.
