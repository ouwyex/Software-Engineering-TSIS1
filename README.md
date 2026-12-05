# adiz / systems

Personal portfolio of Adiz Ashirbekov (Information Systems, KBTU) in Kazakh, Russian and English. Course work: TSIS #01, Software Engineering.

Vibe coding platform: Bolt.new. Review and quality iteration: Claude (AI assistant). See `docs/`.

## Run
Requires Node.js 22.

    npm ci
    npm run dev
    npm run typecheck && npm run lint && npm run build
    npx vite preview --port 4173      # then, in another terminal:
    npx playwright install chromium   # once
    npm run test:e2e

## Structure
- `src/content/` dictionaries (kk, ru, en) and types
- `src/App.tsx` view, `src/index.css` styles
- `public/` images, 404 page, robots.txt, .htaccess
- `tests/` browser tests and last results
- `docs/` requirements, privacy, design, diagrams, testing, reflection

## Deploy to InfinityFree
1. Create the account and a free subdomain; install the free SSL certificate.
2. `npm run build`
3. Upload the contents of `dist/` (including `.htaccess`) into `htdocs/`.
4. Open the HTTPS address and run `BASE_URL=https://YOUR-SUBDOMAIN npm run test:e2e`. If the host injects its own scripts, record any resulting failures.

## Licence
Site content and photograph: © 2026 Adiz Ashirbekov, all rights reserved. Third-party components: see THIRD_PARTY.md.
