# roomtral

Marketing site for **roomtral** — property management software for hospitality.

**Tagline:** Every stay. Simply managed.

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

**Try the demo** links to the separate demo app (`NEXT_PUBLIC_DEMO_URL`).

## Local

```bash
cp .env.example .env.local
npm run dev
```

## Env

| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_DEMO_URL` | Demo PMS URL (default production demo) |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Contact mailto target |

This repo is marketing only. It does not connect to a hotel database.
