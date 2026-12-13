# Talimi — Go live with Supabase (5 minutes)

## 1. Run the database schema

1. Open [Supabase SQL Editor](https://supabase.com/dashboard/project/fitopykcipqwohuuupcf/sql)
2. Paste everything from `supabase/schema.sql`
3. Click **Run**

### 1b. Run the v2 migration

In the same SQL Editor, run everything from `supabase/migration_v2.sql`.
This adds posts, likes, lesson progress, and the `complete_lesson()` function.

## 2. Add your anon key to the website

1. Supabase → **Project Settings → API**
2. Copy **anon public** key
3. Create a `.env` file (or a GitHub secret named `VITE_SUPABASE_ANON_KEY`):

```env
VITE_SUPABASE_URL=https://fitopykcipqwohuuupcf.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

(The old plain-JS site now lives in `legacy/` and still uses `config.js`.)

3b. Old instructions for the legacy site:

```js
window.TALIMI_CONFIG = {
  supabaseUrl: 'https://fitopykcipqwohuuupcf.supabase.co',
  supabaseAnonKey: 'PASTE_YOUR_ANON_KEY_HERE',
};
```

4. Commit & push (or edit on GitHub → Commit)

## 3. Auth settings

Supabase → **Authentication → URL configuration**

- **Site URL:** `https://nurzhk.github.io/Talimi`
- **Redirect URLs:** `https://nurzhk.github.io/Talimi/**`

Optional: disable “Confirm email” under Auth → Providers → Email while testing.

## 4. Create your admin account

1. Open https://nurzhk.github.io/Talimi
2. **Sign up** with your email + password
3. In SQL Editor run:

```sql
update public.profiles
set role = 'admin'
where email = 'YOUR_EMAIL@example.com';
```

4. Refresh the site → you should see **Admin** in the nav
5. Click **Admin** → **+ New lesson** → create lessons for grades 1–4

## 5. Students

Anyone can sign up, open a subject, complete lessons, and earn XP + streak.
