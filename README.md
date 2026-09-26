# Roomtral

Marketing site for **Roomtral** — hotel and apartment management software.

**Tagline:** Every stay. Simply managed.

**Brand:** Roomtral Brand Identity Book v1.0 (deep teal `#07575B`, Plus Jakarta Sans, McCaesar Technology Solutions endorsement).

## Live

| Surface | URL |
|---------|-----|
| Marketing | https://roomstral.vercel.app |
| Interactive demo | https://roomstral-demo.vercel.app |
| GitHub | https://github.com/McCaesar-Technology-Solutions/roomstral |

## Pages

- `/` — Landing
- `/features` — What the product does
- `/contact` — Get in touch
- `/demo`, `/try`, `/try-demo` — Redirect to the interactive demo

## Local

```bash
cp .env.example .env.local
npm run dev
```

## Env

| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_DEMO_URL` | Base URL of the demo PMS (role picker). Default `https://roomstral-demo.vercel.app` |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Contact form / mailto target |
