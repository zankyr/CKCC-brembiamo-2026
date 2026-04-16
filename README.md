# kayak-team-board

Simple static web app to coordinate a kayak team with a much easier flow than editing a WhatsApp message by hand.

## What this MVP does

- Lets each participant find their own name quickly.
- Shows only the few fields that matter: club departure, race, club kayak need, car availability, seats, kayak capacity, notes.
- Builds a ready-to-send WhatsApp summary from the latest state.
- Works as a plain static site with no build step.

## Important limitation

This repository currently ships in `demo locale` mode:

- data is saved in the browser via `localStorage`
- changes are **not shared** between different people or devices

That means:

- `GitHub Pages` is fine for publishing the interface
- `GitHub Pages alone` is **not enough** for collaborative team editing

## Recommended real deployment for this event

Best simple architecture for this project:

1. Frontend on `GitHub Pages`
2. Shared database on `Supabase`
3. No login at all

Why this is a good fit:

- GitHub Pages is cheap and easy to publish
- the app stays simple because it is still just HTML/CSS/JS
- Supabase gives shared data without building your own backend server
- there is nothing for users to remember or configure
- when the event is over, you can just disable the project

## Alternative options

### Option A: GitHub Pages only

Good for:

- prototype
- visual approval
- internal tests

Not good for:

- real shared updates
- multi-user saving

### Option B: Vercel or Netlify + Supabase

Good for:

- easier custom domain setup
- nicer deployment workflow for teams

Still very similar technically.

## What I would do here

Because this app only needs to live until Sunday, April 19, 2026, I would keep it as simple as possible:

1. publish the frontend on `GitHub Pages`
2. connect it to one shared `Supabase` table
3. skip login entirely
4. after the event, disable or delete the Supabase project

## Suggested next product step

After validating this UI with the team, the next implementation step should be:

1. add Supabase table `participants`
2. load/save participant data from Supabase instead of `localStorage`
3. keep editing public and frictionless, since this is a temporary coordination tool

## Local preview

Because this is a static app, you can open `index.html` directly in the browser or serve the folder with any simple static server.
