<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# AGENTS.md

Guidance for AI coding agents working in this repository.

## Project overview

This is the **MokshaSetu website** — the marketing site for MokshaSetu, an app that helps Indian families plan and settle a loved one's digital legacy on the India Stack (Aadhaar · DigiLocker · Account Aggregator/DEPA · UDGAM · DPDP Act §14). Built for **Moonshot Avishkar 2026**. The app itself lives at [KumarRishaABH/MokshaSetu](https://github.com/KumarRishaABH/MokshaSetu) — do not modify it from here.

The site is inspired by nexheir.com's narrative structure, with one core differentiator woven through every page: **assets and nominees are fetched directly from institutions (Account Aggregator), not typed by the user** — and adding a nominee happens via institution tie-ups or a redirect to the institution's own website.

## Non-negotiables

1. **Brand rule: the product is MokshaSetu. Never write "Virasat" anywhere** — not in copy, metadata, comments, or alt text.
2. **All user-facing copy lives in `src/lib/content.ts`.** Never hardcode strings in a component. Components render typed data from that file.
3. **No new dependencies** beyond `motion`, `clsx`, `tailwind-merge` and what create-next-app ships. Justify any exception in the commit message.
4. **No backend, no forms, no analytics, no cookies.** The site is 100% static. CTAs are internal links or `mailto:` links.
5. **No secrets, no real personal data.** App-store URLs are `#` placeholders until the app is published. Emails are `hello@mokshasetu.com` / `partnerships@mokshasetu.com`.
6. **Institution names (HDFC Bank, LIC, SBI, …) appear only as coverage context** (e.g. the marquee under "the institutions your money already lives at"). Never claim a partnership that doesn't exist.
7. **Stats must keep their sources** (RBI Annual Report 2024, IRDAI/AMFI, Centre for Policy Research).
8. The guardrail is product law, quote it verbatim: **"We verify; we never move money or take title."** Money is always credited by the institution, by name.

## Page scope (v1 — only build what is listed)

- `/` — hero → unclaimed-wealth stats → "two ends of one bridge" problem story → "Fetched, not typed" bento → two-journeys teaser → asset-coverage grid → security teaser → for-institutions → FAQ teaser → final CTA.
- `/how-it-works` — planner journey timeline (Aadhaar login → discovery → assets & nominations → add nominees → digital vault → nominees → last wishes), nominee journey timeline (Aadhaar login → death certificate → registry check → entitlements → verified information in one place), behind-the-scenes (what a verified nominee sees). The nominee is informed only — MokshaSetu offers no settlement or claim processing.
- `/security` — five pillars, **end-to-end encryption first**, then India Stack verification, "we verify; we never move money", DPDP §14 trustee-not-owner, no-credentials rule; India Stack chips; guardrail banner.
- `/will` — lawyer-assisted will route: remote lawyer consultation → print & sign with two witnesses (ISA §63) → keep the signed original where you choose → record its location in MokshaSetu → location shared with the named person after death is verified. Legal-clarity cards: Indian Succession Act 1925 (non-Muslims may bequeath 100% of self-acquired, non-ancestral property) vs Muslim personal law (1/3 rule). Framed as location record only — we never hold the document, move money, or take title.
- `/faq` — full accordion from `faqItems` + contact mailto.

## Tech stack rules

- Next.js App Router + TypeScript (strict) + Tailwind CSS v4. Server components by default; add `"use client"` only when a component uses hooks/motion.
- Aceternity UI components live **only** in `src/components/ui/aceternity/`, each with a header comment crediting https://ui.aceternity.com. `accordion.tsx` is a hand-rolled equivalent (no Radix dependency).
- Merge classes with `cn()` from `src/lib/utils.ts`.
- Fonts: Fraunces (`--font-fraunces`, display/serif) + Inter (`--font-inter`, body) via `next/font`, exposed as `font-display` / `font-sans`.
- Recurring page furniture (SectionHeading, PageHeader, PrimaryCta/SecondaryCta/AppStoreBadges, DiyaMark, Navbar, Footer) lives in `src/components/layout/`. Home-page sections live in `src/components/sections/home/`.

## Design system (Graphite & Emerald — the trust palette)

> Palette decisions (Sep 2026): v1 mirrored the app's navy/gold — dropped. v2 iris/purple — dropped by user ("purple is not good"). Current: **dark mode, emerald accent** — green reads as security, money and safety, which is the product's core promise. Do not reintroduce navy/gold or purple tokens.

| Token | Value | Use |
|---|---|---|
| `--color-graphite` | `#0c1210` | page background (green-tinted near-black) |
| `--color-graphite-deep` | `#070b09` | darker bands (footer, security teaser, how-it-works) |
| `--color-graphite-soft` | `#14201b` | raised surfaces |
| `--color-emerald` | `#10b981` | brand accent, CTAs (gradient to `teal-300`, dark text on top) |
| `--color-emerald-soft` | `#6ee7b7` | accent text on dark, eyebrows |
| `--color-mist` | `#eff5f2` | primary text |
| `--color-card` | `#e9f6ef` | card tint (`bg-card/[0.03]`) |
| `--color-muted-ink` | `#8c9791` | secondary text |
| `--color-brand-green` / `--color-brand-red` | `#34d399` / `#f87171` | success / danger (no-nominee flags) |

Sans display headings (`font-display` → Sora) over sans body (`font-sans` → DM Sans). The diya motif (`DiyaMark`) is the logo mark, recolored to the emerald gradient. CTAs use the emerald→teal gradient with dark text for contrast and trust; cards get hover lift + emerald shadow. Animations are Tailwind v4 `@theme` tokens: `animate-spotlight`, `animate-marquee`, `animate-bridge-flow`; plus the `.bg-grid-graphite` utility in `globals.css`.

## Commands

Run before finishing any change:

```bash
npm run lint    # zero errors
npm run build   # must compile clean
npm run dev     # visual check all 4 routes at 375px and 1440px
```

## Code conventions

- Components are small, stateless where possible, and data-driven: render arrays from `content.ts` with `.map()`.
- Keep the file map: `src/app/` (routes + metadata), `src/components/layout/`, `src/components/sections/home/`, `src/components/ui/aceternity/`, `src/lib/` (`content.ts`, `utils.ts`).
- Per-page `metadata` export with title (template `%s · MokshaSetu`) and description from `content.ts`.
- Keep code comment-free where self-documenting; comments only for non-obvious decisions and Aceternity attribution.


