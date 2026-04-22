# kayak-team-board

Simple static web app to coordinate a kayak team with a much easier flow than editing a WhatsApp message by hand.

## What this MVP does

- Lets each participant find their own name quickly.
- Shows only the few fields that matter: club departure, race, club kayak need, car availability, seats, kayak capacity, notes.
- Builds a ready-to-send WhatsApp summary from the latest state.
- Works as a plain static site with no build step.
- Can run in local demo mode or with a shared Supabase backend.

## Important limitation

This repository currently ships in `demo locale` mode until you fill `config.js`:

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

## Supabase setup

1. Create a new Supabase project.
2. Open the SQL Editor.
3. Run the script in `supabase-setup.sql`.
4. Open `config.js`.
5. Fill:

```js
window.KAYAK_APP_CONFIG = {
  supabaseUrl: "https://YOUR_PROJECT.supabase.co",
  supabaseAnonKey: "YOUR_SUPABASE_ANON_KEY",
};
```

6. Commit and push `config.js`.
7. Publish the repo with GitHub Pages.

When `config.js` is empty, the app falls back to browser-local demo storage.

## Security note

This setup intentionally allows anonymous reads and updates because the site is temporary and has no login.

- Use only the Supabase `anon` key in `config.js`
- Never expose the `service_role` key in the frontend
- Delete or pause the Supabase project after the event

## Suggested next product step

After validating this UI with the team, the next implementation step should be:

1. add Supabase table `participants`
2. load/save participant data from Supabase instead of `localStorage`
3. keep editing public and frictionless, since this is a temporary coordination tool

## Local preview

Because this project may load external resources and browser APIs, it is better to run it through a tiny local web server instead of opening `index.html` with `file://`.

From the project folder:

```bash
chmod +x serve-local.sh
./serve-local.sh
```

Or with `make`:

```bash
make serve
```

Then open:

```text
http://localhost:8000
```

You can also choose another port:

```bash
./serve-local.sh 8080
```

Or:

```bash
make serve PORT=8080
```
