# TrustCircle

Faith-based party games that spark funny realisations and deep conversations. Pick your faith, pick your game, pick your vibe — and play.

**Live:** [trustcircle-ochre.vercel.app](https://trustcircle-ochre.vercel.app)

## Features

- **5 Game Modes**: Most Likely To, Would You Rather, Never Have I Ever, Truth or Dare, Hotter Takes
- **3 Vibes per mode**: Funny, Deep, Halal Spicy (+ Mixed for a shuffle of all)
- **100+ questions** in the Muslim edition — balancing faith-specific humor with universal human experiences
- **Instant play** — no sign-up, no downloads, just open and go
- **Multi-faith architecture** — placeholders for Christian, Jewish, Hindu, Sikh, and Buddhist editions
- **Mobile-first** dark UI with smooth card animations
- **Resilient data layer** — works with Supabase or embedded fallback data

## Tech Stack

- **Framework**: Next.js 14 (App Router, TypeScript)
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+
- npm
- Supabase CLI (`npm install -g supabase`)

### Setup

1. Clone the repo:
   ```bash
   git clone https://github.com/ahmed11105/trustcircle.git
   cd trustcircle
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.local.example .env.local
   ```
   Fill in your Supabase project URL and anon key. Get these from your [Supabase dashboard](https://supabase.com/dashboard).

4. Set up the database:
   ```bash
   supabase link --project-ref <your-project-ref>
   supabase db push
   ```
   This creates the tables and seeds all the questions.

5. Start the dev server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
trustcircle/
├── src/
│   ├── app/
│   │   ├── page.tsx                    # Landing page — faith selector
│   │   ├── globals.css                 # Dark theme + animations
│   │   └── play/
│   │       └── [faith]/
│   │           ├── page.tsx            # Game mode selector
│   │           └── [mode]/page.tsx     # Game screen — vibe picker + cards
│   ├── components/
│   │   └── GameCard.tsx                # Question card with prev/next nav
│   └── lib/
│       ├── supabase.ts                 # Supabase client + TypeScript types
│       ├── data.ts                     # Data fetching with Supabase + fallback
│       └── fallback-data.ts            # Embedded questions (offline resilience)
├── supabase/
│   └── migrations/                     # Database schema + seed data
└── .env.local.example                  # Environment variable template
```

## How It Works

1. **Landing page** fetches faiths from Supabase (or fallback data) and shows active editions + coming-soon placeholders
2. **Game mode page** displays the 5 available games with color-coded cards
3. **Game screen** shows instructions, then lets you pick a vibe (Funny/Deep/Halal Spicy/Mixed)
4. Questions are fetched, shuffled, and displayed one at a time on cards
5. **Truth or Dare** has an extra step — pick Truth or Dare before seeing the prompt, and questions are filtered accordingly
6. **Would You Rather** shows a split-card layout with Option A / OR / Option B

Data flows: Supabase PostgreSQL -> `@supabase/supabase-js` client -> Next.js pages. If Supabase is unreachable, the identical embedded fallback data kicks in seamlessly.

## Adding a New Faith Edition

1. In the Supabase dashboard or via migration, update the `faiths` table: set `is_active = true` for the faith
2. Add questions to the `questions` table referencing the faith's ID
3. Update `fallback-data.ts` with the same questions for offline resilience
4. The UI automatically picks up the new edition — no code changes needed

## Deployment

Deployed on Vercel. To deploy your own:

1. Push to GitHub
2. Import the repo on [vercel.com](https://vercel.com)
3. Add environment variables in Vercel dashboard:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy

## License

MIT
