# Project memory

## Product intent & audience

- Trilingual (Kazakh, Russian, English) personal portfolio for a KBTU Computer Science student (Adiz Ashirbekov) specializing in ML/AI / Information Systems.
- Sections: education, projects, interests, future plans, contacts.
- Target audience: recruiters, academic contacts, peers viewing a student portfolio.
- Language switcher across all three languages; content fully translated in dictionary system.

## Brand personality & voice

- Student-oriented, professional yet personal; concise, invitation-style content (contact section invites outreach rather than using a form).
- Multilingual equality — Kazakh, Russian, and English all first-class.

## Visual design & UX direction

- Vite + React + Tailwind CSS + Lucide React icons.
- Import project modules via `@/` alias (`@/components/...` → `src/components/...`); avoid deep relative paths.
- Production-quality, non-cookie-cutter aesthetic expected by the user.
- Hero: personal photo (local asset) replaces the former abstract schematic — framed as a professional portrait with branded frame, subtle darkening, responsive cropping, caption "Adiz Ashirbekov — Information Systems · KBTU", and alt text for accessibility.
- Contact section: no message form — only short invitation text plus social link buttons (GitHub, LinkedIn).
- Avoid unused imports/state; keep components clean after refactors.

## Decisions, constraints & rationale

- Personal photo embedded in hero as local asset instead of abstract illustration; old imports removed so build, type-check, and lint all pass.
- Message-send form fully removed from contact section (state, handler, `Send`/`Check`/`Mail` icons, dictionary fields in all three languages) — user requested a form-free contact section.
- All placeholder/lorem data replaced with real personal data; site is launch-ready.
- No extra UI/icon packages beyond lucide-react and Tailwind.

## Open questions & assumptions

- Assumption: GitHub and LinkedIn are the only desired contact channels; email/other socials may be added later if requested.
- Assumption: portfolio content (education, projects, interests, future plans) is stable and doesn't need a CMS.
- Future: may need a downloadable CV/resume link or project detail pages if user requests.