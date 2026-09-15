# MokshaSetu Website

**The bridge between what you built and who you built it for.** The marketing site for MokshaSetu — an app that helps Indian families plan and settle a loved one's digital legacy on the India Stack (Aadhaar · DigiLocker · Account Aggregator/DEPA · UDGAM · DPDP Act §14). Built for Moonshot Avishkar 2026.

The app lives at [KumarRishaABH/MokshaSetu](https://github.com/KumarRishaABH/MokshaSetu).

## The story this site tells

One person saves for their family their whole life. After they're gone, that same family can't reach the money — ₹78,213 Cr of unclaimed deposits sit in Indian banks (RBI 2024). MokshaSetu is the bridge between the two ends:

- **Fetched, not typed** — assets and existing nominations come straight from institutions via the Account Aggregator framework; no-nominee accounts are flagged in red; adding a nominee happens via institution tie-ups or a redirect to the institution's own website.
- **Two journeys, one bridge** — the planner sets everything up once; the nominee claims with dignity after verification.
- **The will route** — a remote lawyer helps you draft a will (Indian Succession Act 1925: non-Muslims may bequeath 100% of self-acquired, non-ancestral property); you sign it with two witnesses, keep the signed original where you choose, and record its location in MokshaSetu — shared with the person named only after death is verified.
- **We verify; we never move money or take title** — the verified nominee is informed and sees one clear, verified picture of every asset left for them; the institution holds the money and deals with the family directly.

## Stack

- Next.js (App Router) + TypeScript + Tailwind CSS v4 — 100% static, no backend
- [Aceternity UI](https://ui.aceternity.com/components) free components (adapted to the MokshaSetu palette) in `src/components/ui/aceternity/`
- `motion` + `clsx` + `tailwind-merge`
- Fonts: Sora (display) + DM Sans (body) via `next/font`
- Theme: graphite `#0c1210` + emerald `#10b981` — dark and trust-oriented (green = security, money, safety); deliberately different from the app's navy/gold palette

## Getting started

```bash
npm install
npm run dev     # http://localhost:3000
```

```bash
npm run lint    # eslint (zero errors expected)
npm run build   # production build (must pass)
```

## Structure

```
src/
├── app/                     # routes: /, /how-it-works, /will, /security, /faq
├── components/
│   ├── layout/              # navbar, footer, page header, CTAs, diya mark
│   ├── sections/home/       # one file per home-page section
│   └── ui/aceternity/       # Aceternity UI components (adapted)
└── lib/
    ├── content.ts           # ALL copy & data — single source of truth
    └── utils.ts             # cn() class merge helper
```

Agents: read [AGENTS.md](AGENTS.md) before contributing — brand rules, page scope, and conventions live there.

## Placeholders

- App store links (`#`) go live when the app is published.
- Emails: `hello@mokshasetu.com` (contact) · `partnerships@mokshasetu.com` (institutions).
