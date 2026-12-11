# Beauty by Linh

Lashes studio website built with React + Vite + TypeScript.

## What is included

- Multi-page SPA experience with React Router (`/`, `/tjenester`, `/priser`, `/galleri`, `/vippeextensions`)
- Booking buttons that link straight to the Timma service list
- Stripe Payment Link support on the pricing page (optional)
- Supabase contact capture from footer form (optional)
- Deployment-ready SPA rewrites for Vercel (`vercel.json`)

## Local development

```bash
npm install
npm run dev
```

Build production bundle:

```bash
npm run build
npm run preview
```

Check the price list against Timma (names, prices, durations, cancellation and gift card amounts):

```bash
npm run check-timma
```

It exits with 0 when everything matches, 1 when something differs and 2 when Timma could not be
read. It is not part of the build, since it relies on the data Timma's own booking page loads,
which is not a documented service.

## Environment setup

Copy `.env.example` to `.env.local` and fill in values you want to enable.

```bash
cp .env.example .env.local
```

### Stripe (optional)

The pricing page can show direct deposit checkout buttons using Stripe Payment Links.

- `VITE_STRIPE_PAYMENT_LINK_NEW_SET`
- `VITE_STRIPE_PAYMENT_LINK_REFILL`
- `VITE_STRIPE_PAYMENT_LINK_LIFT`

If these are empty, the UI falls back to standard booking text.

### Supabase contact form (optional)

Footer form will insert submissions into Supabase when these are set:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`
- `VITE_SUPABASE_CONTACT_TABLE` (default: `contact_messages`)

If not configured, the form falls back to opening a pre-filled `mailto:` draft.

Apply the table/policy SQL from:

- `supabase/contact_messages.sql`

## Deploy (Vercel)

1. Build passes locally:

```bash
npm run build
```

2. Deploy preview:

```bash
vercel deploy
```

3. Deploy production (only when ready):

```bash
vercel deploy --prod
```

The project includes `vercel.json` SPA rewrite rules so route refreshes continue to work.
