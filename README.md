# Roomstral

Marketing site for **Roomstral** — property management software for hospitality operators.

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

**Try the demo** links to the separate demo app (`NEXT_PUBLIC_DEMO_URL`), where visitors pick a role (owner, manager, receptionist, technician, guest).

## Local

```bash
cp .env.example .env.local
# set NEXT_PUBLIC_DEMO_URL to your demo deploy (or local DEMO_MODE PMS)
npm run dev
```

## Env

| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_DEMO_URL` | Base URL of the demo PMS (role picker). Default `http://localhost:3001` |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Contact form / mailto target |

This repo is marketing only. It does not connect to a hotel database.
