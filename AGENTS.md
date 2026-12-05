# Instructions for AI coding agents

## Scope
Static trilingual portfolio. No backend, authentication, forms or analytics without an explicit request.

## Commands
`npm ci`, `npm run dev`, `npm run typecheck`, `npm run lint`, `npm run build`, `npm run test:e2e`

## Conventions
- All visible text lives in `src/content/{kk,ru,en}.ts`; change all three together.
- Import with the `@/` alias. TypeScript strict mode.
- Icons from lucide-react; add packages only when necessary and record the licence.

## Content rules
- Never invent facts, achievements, metrics, certificates or links; use `[TO COMPLETE]`.
- Never add phone, address, email, grades, documents or secrets.
- Photos of other people need permission or must be blurred.

## Acceptance
Criteria AC-01…AC-23 in `docs/01-requirements.md`. Type check, lint, build and browser tests must pass.
