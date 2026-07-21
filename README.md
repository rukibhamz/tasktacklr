# TaskTacklr

**Stop forgetting. Start finishing.**

TaskTacklr is an AI-powered accountability app that uses escalating reminders, financial stakes (virtual coins), and mood-aware pressure so you actually follow through on important tasks.

---

## Tech Stack (MVP)

- **Frontend:** Next.js 14 (App Router), TypeScript, Tailwind CSS
- **Backend:** Supabase (PostgreSQL, Auth, Realtime, Edge Functions)
- **State:** Zustand
- **UI:** shadcn/ui (add when ready: `npx shadcn@latest init`)
- **Later:** OneSignal (push), Stripe (payments), Anthropic Claude (AI task breakdown), Resend/Postmark (email)

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Environment variables

Copy the example env and fill in your keys:

```bash
cp .env.example .env.local
```

Required for auth and data:

- `NEXT_PUBLIC_SUPABASE_URL` — from [Supabase](https://supabase.com/dashboard) project settings
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — anon/public key from same project

Optional for later:

- `ANTHROPIC_API_KEY` — for AI task breakdown (Claude)
- Stripe, Resend, OneSignal — when you add payments, email, push

### 3. Supabase setup

1. Create a project at [supabase.com](https://supabase.com).
2. In the SQL Editor, run the migration:  
   `supabase/migrations/001_initial_schema.sql`  
   (creates `profiles`, `tasks`, `mood_checkins`, `coin_transactions`, `weekly_reports`, RLS, and trigger for new users).

### 4. Run the app

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Project structure

```
tasktacklr/
├── app/                 # Next.js App Router (pages, layout)
├── components/          # React components (add as you build)
├── lib/
│   ├── supabase/        # Browser & server Supabase clients
│   └── types.ts         # Shared types (Task, Profile, Mood, etc.)
├── supabase/
│   └── migrations/      # SQL schema and migrations
└── .env.example
```

---

## MVP roadmap (from PRD)

| Week   | Focus |
|--------|--------|
| 1–2    | Foundation: auth (email/password), onboarding, DB schema |
| 3–4    | Core tasks: create (with priority), dashboard tabs, task cards, share sheet |
| 4      | Mood: daily check-in, mood history, reminder adjustment |
| 5      | Reminders + wallet: push (OneSignal), escalation logic, coins, penalties, transaction history |
| 6      | AI + reports: Claude task breakdown, weekly report cron, email |
| 7      | Polish: settings, errors, PWA manifest, analytics |
| 8      | Launch prep: beta, landing, Product Hunt |

---

## Key product details

- **Reminders:** Escalate by priority and days stale (e.g. high priority: 2x → 4x/day).
- **Coins:** Subscription/top-up grants coins; penalties for stale/deleted tasks; spend on AI help or snooze.
- **Mood:** Energized / Okay / Struggling adjusts frequency and tone (e.g. struggling = fewer reminders, 50% penalties).
- **Tiers:** Free (basic reminders, simple report) vs Paid $5/mo (escalating reminders, coins, AI help, detailed report).

See the full **Executive PRD** (in your repo or doc) for personas, metrics, and go-to-market.

---

## Scripts

- `npm run dev` — start dev server
- `npm run build` — production build
- `npm run start` — run production build
- `npm run lint` — run ESLint

---

## License

Private / All rights reserved (or add your license).
