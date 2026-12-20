# Talimi

**Learn smarter. Stay consistent. Grow together.**

Modern Duolingo-inspired educational platform for elementary school (Grades 1–4).  
Primary language: **Kazakh**. Also supports Russian, English and Turkish.

## Features (current)

- Dark theme with blue + yellow accents, friendly rounded type (Baloo 2 + Nunito)
- **TalimBot** mascot with moods (happy, cheer, sad, think)
- Duolingo-style lesson path: Math and Science, Grades 1–2
- XP, levels, streaks, daily goal, badges, leaderboard, community posts
- Kazakh / Russian / English interface and lessons (`src/i18n.tsx`, `src/data/curriculum.ts`)
- Learn-first step with text + illustrated stickers + optional YouTube video (`video` field per lesson)
- Hints, read-aloud (browser voices), mistake review, star ratings, sound effects
- Quick Math 30-second game
- Grades 1–11: Math, Science, Language (English), ICT and Chess — 115 lessons, 378 questions, in Kazakh / Russian / English
- Math for Grades 3–11 generates fresh practice every time (`src/data/math.ts`)
- A mascot for every subject (Numi, Atomi, Lexi, Bytey, Rookie); TalimBot stays with you in all of them
- Interactive chess board that shows how each piece moves
- Student profile: birthday + grade (private), grade-based dashboard, birthday greeting
- Curated learning resources per subject and grade (`src/data/resources.ts`)
- 9 subjects, each with its own mascot: Math, Science, Language, ICT, Chess, Geography, History, Kazakh language, Logic (170 lessons, 574 questions)
- Final exam for every subject and grade (timed, 70% to pass) + mixed practice quiz with instant feedback
- Chess with 6 bot characters (Pip 500 → Khan 2000), your own Elo rating (rated + practice), animated pieces, promotion, chess leaderboard
- Hand-illustrated mascot cast (TalimBot + 9 subject mascots + 5 chess-piece bots), see /team
- Post composer: topics for every subject, sticker picker, instant posting
- Game zone: Quick Math, Memory Match, Quiz Blitz, real Chess vs Computer (chess.js + own engine in a Web Worker), Chess Puzzles
- 36 achievements in 7 categories with tiers, progress bars and an unlock pop-up
- Register and go: no email confirmation (auto-confirm trigger in supabase/migration_v5.sql)
- Admin mode (only nur.games.dev@gmail.com): add lessons with quizzes and study abstracts at /admin
- Soft page animations; sparks, glow and bounce on correct answers, shake on wrong ones
- Mobile floating "island" navigation
- Own SVG sticker set instead of emoji (`src/components/Sticker.tsx`, write `:apple:` in lesson text)
- Custom SVG logo (no emojis)
- Mobile-first responsive design
- **Streak system**
- **Subjects**: Mathematics, Science, ICT
- Content structure for **Grades 1–4**
- Real authentication with **Supabase**
- React + TypeScript + Vite + Tailwind

## Tech Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- React Router
- Supabase (Auth)
- Lucide React (icons)

## Getting Started

### 1. Clone & install

```bash
git clone https://github.com/NurZHK/Talimi.git
cd Talimi
npm install
```

### 2. Supabase setup

1. Create a free project at [supabase.com](https://supabase.com)
2. Copy your Project URL and anon public key
3. Create a `.env` file:

```env
VITE_SUPABASE_URL=https://xxxx.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

### 3. Run locally

```bash
npm run dev
```

Open http://localhost:5173

### 4. Build for production

```bash
npm run build
```

The output will be in `dist/`.  
For GitHub Pages the `base` is already set to `/Talimi/`.

## Project Structure

```
src/
  components/     # Logo, Navbar...
  contexts/       # AuthContext
  data/           # Content for grades 1-4
  lib/            # Supabase client
  pages/          # Home, Dashboard, Subject, Auth
```

## Roadmap

- [x] React conversion
- [x] Supabase Auth
- [x] Grades 1–4 content skeleton
- [x] Mobile-first UI
- [x] Custom logo & icons
- [x] Lesson player with hearts, XP and TalimBot
- [x] Progress saving (Supabase, or local for guests)
- [x] Community posts + likes
- [x] Leaderboard and badges
- [ ] Full i18n (titles are kk/ru/en, questions are English)
- [ ] Math and Science Grades 3–4, ICT lessons
- [ ] Admin screen for lessons in the React app

---

Made by **NurZHK** + Grok  
Star the repo if you like the direction!
