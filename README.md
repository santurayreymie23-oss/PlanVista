# PlanVista — Event Visualization & MirrorAR Platform

PlanVista is a web application for professional event planners and individuals planning personal or family events to organize event setups, visualize themes, and prepare for **MirrorAR** venue visualization.

## Tech Stack
- **Framework:** Next.js (App Router) + TypeScript
- **Styling:** Tailwind CSS v4
- **Backend / Auth / Storage:** Supabase (`@supabase/ssr`, `@supabase/supabase-js`)
- **Validation:** Zod
- **Deployment:** Vercel

## Local Development Setup

1. **Install dependencies** (requires Node.js 20+):
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env.local` and add your Supabase project credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your-supabase-project-url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
   ```

3. **Set up the Supabase database & storage:**
   Run the SQL in `supabase/schema.sql` inside your Supabase project's **SQL Editor** to create:
   - `profiles`, `event_projects`, and `contact_inquiries` tables with Row Level Security (RLS)
   - Auto-profile trigger on signup
   - Private `venue-uploads` storage bucket with user-scoped policies

4. **Run the development server:**
   ```bash
   npm run dev
   ```

## Deploying to Vercel
1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the project in Vercel.
3. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` (and optional `NEXT_PUBLIC_SITE_URL`) under **Project Settings → Environment Variables**.
4. Deploy with the default Next.js build settings (`npm run build`).
