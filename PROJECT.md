# TrustCircle — Project Document

## User Prompts

### Original Request (2026-03-23)
> I want you to look at psycat games and see the kinds of games they have, the questions they ask and how the game works overall. I want you to create a game tailored to people of a specific religion. For example, if a group of muslim friends want to play these games, you'd give them prompts tailored to their relgion. This could spark funny realisations, but also deep conversations. Bear in mind, while it may be tailored to people of a specific religion, it's also important to remember that they ARE human as well. So not everything has to be so strictly deep. Lets start with a muslim version of this game, but give me a placeholder for other faiths as well for when we expand and tailor it for them too

## Project Overview

TrustCircle is a faith-based party game web app inspired by PsyCat Games. It provides question-based party games (Most Likely To, Would You Rather, Never Have I Ever, Truth or Dare, Hotter Takes) tailored to specific religious communities. The Muslim edition is live with 100+ questions; other faiths (Christian, Jewish, Hindu, Sikh, Buddhist) are placeholders showing "Coming Soon".

## Tech Stack

- **Framework**: Next.js 14 (App Router, TypeScript)
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Client**: @supabase/supabase-js
- **Deployment**: Vercel

## Architecture

- Server-rendered landing page and faith/game mode selection pages
- Client-side game page with state management for card progression
- Supabase as primary data source with embedded fallback data for resilience
- No auth required — instant pick-and-play

## Database Schema

### Tables
- **faiths**: id, name, slug, emoji, description, is_active, display_order
- **game_modes**: id, name, slug, description, icon, instructions, display_order
- **categories**: id, name, slug, emoji, description, display_order (funny, deep, halal-spicy, mixed)
- **questions**: id, faith_id, game_mode_id, category_id, question_text, option_a, option_b, is_dare

### RLS Policies
- All tables have RLS enabled with public read-only access

## Supabase Configuration

- **Project**: iceBreak (ref: prutjulqknssabkdyauo)
- **Region**: West EU (Ireland)
- **Features**: Database only (no Auth, Storage, or Realtime needed for MVP)

## Key Files & Folders

```
trustcircle/
├── src/
│   ├── app/
│   │   ├── layout.tsx          — Root layout with metadata
│   │   ├── page.tsx            — Landing page with faith selector
│   │   ├── globals.css         — Dark theme styles + animations
│   │   └── play/
│   │       └── [faith]/
│   │           ├── page.tsx    — Game mode selector
│   │           └── [mode]/
│   │               └── page.tsx — Game screen (vibe picker + cards)
│   ├── components/
│   │   └── GameCard.tsx        — Question card with navigation
│   └── lib/
│       ├── supabase.ts         — Supabase client + types
│       ├── data.ts             — Data fetching with fallback
│       └── fallback-data.ts    — Embedded questions for offline
├── supabase/
│   └── migrations/
│       ├── 20260323172512_create_game_schema.sql
│       ├── 20260323172542_seed_muslim_questions.sql
│       └── 20260323222507_grant_access.sql
└── .env.local                  — Supabase URL + anon key
```

## Environment Variables

- `NEXT_PUBLIC_SUPABASE_URL` — Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Supabase anonymous key

## Design Decisions

- **Fallback data**: Embedded question data mirrors the Supabase seed, so the app works even when the database is unreachable (e.g., during PostgREST cache issues)
- **No auth**: PsyCat-style instant play — no barriers to entry
- **Dark theme**: Modern, mobile-first dark UI with gradient accents
- **Faith architecture**: faith_id on questions allows easy expansion — add a new faith row and questions, the UI automatically picks them up
- **Truth or Dare filtering**: Questions are loaded together but filtered client-side based on truth/dare selection

## Status

- Muslim edition: COMPLETE (100+ questions across 5 modes × 3 vibes)
- All game modes tested and working
- Build passes cleanly
- Fallback data layer verified working
