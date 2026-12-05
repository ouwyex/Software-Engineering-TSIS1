## Architecture

A static React + TypeScript single-page application built with Vite. `src/content` holds typed dictionaries (content), `src/App.tsx` renders them (view), `src/index.css` styles them.

- **Page structure:** header, hero, profile summary, education, projects and learning, interests and achievements, future plans, contacts, footer.
- **Navigation:** anchor links to section ids; a collapsible menu below 800 px; a skip link.
- **Language switching:** React state selects a dictionary; the document `lang`, title and description are updated.
- **Storage:** one `localStorage` key, `language`. No database or server.
- **Reuse:** the `SectionIntro` component and the `Copy` type; third-party components are listed with licences.

## Design decisions and trade-offs

| ID | Decision | Rationale | Trade-off |
|---|---|---|---|
| DD-01 | Static site, no backend | Fewer risks, free hosting | Updates need a rebuild |
| DD-02 | Typed dictionaries instead of an i18n library | Missing keys fail the type check | No plural or formatting helpers |
| DD-03 | Profile links instead of a form | No personal messages to process | Visitors need those services |
| DD-04 | Self-hosted fonts | No third-party request | Larger upload; DM Mono lacks Cyrillic, so a fallback is used there |
| DD-05 | Blurred portrait background | Protects bystanders, keeps a personal image | Less context in the photo |
| DD-06 | Remember language in localStorage | Convenience without cookies | Per browser only |
| DD-07 | Single page | Simple navigation on mobile | No separate URL per language |

The sitemap, wireframes (as-built, low fidelity) and UML diagrams follow. Editable Mermaid sources are in `docs/diagrams/`.
