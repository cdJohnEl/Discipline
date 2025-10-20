# Discipline

Discipline is a small PWA built with Next.js and React for tracking daily habits, day notes, and basic analytics. It's a focused mini-project intended for personal productivity — lightweight, offline-capable, and using modern React/Next features.

## Key features

- Add/edit/remove habits with emoji, color, and category
- Day checks and notes stored in IndexedDB (client-side)
- Small analytics views (completion rate, streaks)
- Progressive Web App (PWA) friendly: manifest, service worker
- Tailwind CSS + custom UI components inspired by Radix

## Tech stack

- Next.js 15 (app directory)
- React 19
- TypeScript
- Tailwind CSS
- Radix UI primitives
- Recharts for charts
- Zustand for lightweight state
- IndexedDB for offline storage

## Quick start (Windows / PowerShell)

1. Install dependencies

```powershell
npm install
```

2. Run the development server

```powershell
npm run dev
```

3. Build for production

```powershell
npm run build
npm run start
```

## What I changed to resolve a dependency conflict

During setup you may encounter an `ERESOLVE` error due to a peer dependency conflict between `vaul` (which requires React 16/17/18) and this project (React 19). To fix this safely I removed `vaul` and replaced the project's `Drawer` implementation with a Radix-based one (in `components/ui/drawer.tsx`). This keeps the UI behavior while avoiding downgrading React.

If you intentionally want `vaul`, you can either:
- Downgrade React to a compatible version (not recommended for this project), or
- Install with `--legacy-peer-deps` (quick hack, may introduce runtime issues).

## Troubleshooting

- ERESOLVE / peer dependency errors: see "What I changed" above.
- TypeScript errors after pulling: run `npx tsc --noEmit` to see errors. I fixed a few in the repo (db stray characters, chart tooltip typings, modal category typing).
- Vulnerabilities reported by `npm audit`: run `npm audit` then `npm audit fix` or `npm audit fix --force` (careful: `--force` can upgrade major versions and may break things).

## Development notes

- UI primitives are in `components/ui/` and many are thin wrappers around Radix or custom styles.
- IndexedDB helpers are in `lib/db.ts`.
- Types live in `lib/types.ts`.

## Recommended next steps

- Add end-to-end tests for core flows (add habit, mark done, view analytics).
- Improve strict typings for Recharts integrations if you want tighter type safety.
- Add CI workflow (lint, typecheck, build) to catch these issues automatically.

---

If you want the README expanded with screenshots, contribution guidelines, or a deploy target (Vercel), tell me which you'd like and I'll add it.