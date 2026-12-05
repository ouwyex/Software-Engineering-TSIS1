## Audience, goals and scope

| Audience | User goal |
|---|---|
| Recruiter | See skills, projects and a way to get in touch |
| Lecturer | See education, coursework and direction of growth |
| Fellow student | Learn about interests and possible joint work |

**In scope:** single-page static website, Kazakh, Russian and English, desktop and mobile layouts, external profile links. **Excluded:** backend, database, authentication, contact form, analytics, CMS.

**Constraints:** free tools and hosting only (Bolt.new free tokens, InfinityFree); deadline 6 December 2026; truthful content only.

| Risk | Impact | Mitigation |
|---|---|---|
| AI tool token limit (occurred in the first generation) | Interrupted output | Resume in a later turn, verify the build |
| Oversharing personal data | Privacy harm | Content classification, no private identifiers |
| Inaccurate AI-written text or translation | False claims | Compare with facts, author review of all languages |
| Free hosting limits or SSL delay | Late launch | Prepare a static upload package early |
| People in the photograph | Consent problem | Bystanders blurred |

This baseline formalises the requirements of the initial prompt (30 November) and of the course brief; it was written down in this form on 5 December.

## Functional requirements

| ID | Requirement |
|---|---|
| FR-01 | Complete KK, RU and EN versions with a language switcher available throughout |
| FR-02 | Russian is the default; the chosen language is remembered |
| FR-03 | Navigation to every section |
| FR-04 | Projects with honest status labels |
| FR-05 | Education: KBTU, major and previous high school |
| FR-06 | Achievements and extracurricular activities |
| FR-07 | Selected learning portfolio |
| FR-08 | Interests and future plans |
| FR-09 | Safe professional links and a privacy statement |
| FR-10 | Mobile menu |
| FR-11 | Localised page title and description |

## Non-functional requirements

| ID | Category | Criterion |
|---|---|---|
| NFR-01 | Responsiveness | No horizontal overflow from 320 to 1920 px |
| NFR-02 | Usability | Any section reachable with one menu action; no false controls |
| NFR-03 | Accessibility | No automated WCAG 2.1 A/AA violations; keyboard operable |
| NFR-04 | Privacy | No cookies, forms or private identifiers; only the language choice is stored |
| NFR-05 | Security | HTTPS; safe external links; no secrets; no known production dependency vulnerabilities |
| NFR-06 | Performance | Lighthouse performance of at least 90 |
| NFR-07 | Maintainability | Content separated from view; type check, lint and build pass |
| NFR-08 | Reliability | No load errors; graceful behaviour without storage or JavaScript |

## User stories and acceptance criteria

| Story | Priority | ID | Given / When / Then |
|---|---|---|---|
| US-01 As a visitor I want my language | Must | AC-01 | Given the page is open, when I choose KK, RU or EN, then content and `lang` change (default RU) |
| US-01 | Must | AC-02 | Given a language, when it changes, then title and description are in that language |
| US-01 | Should | AC-03 | Given I chose a language, when I reload, then it is kept |
| US-02 As a visitor I want easy navigation | Must | AC-04 | Given the menu, when I choose an item, then that section is shown |
| US-02 | Must | AC-05 | Given only a keyboard, when I press Tab and Enter, then I can skip to content and switch language |
| US-03 As a recruiter I want to assess projects | Must | AC-06 | Given the projects section, when I read it, then I see 3 cards with status and no false controls |
| US-04 As a lecturer I want background facts | Must | AC-08 | Given education, when I read it, then I see KBTU, Information Systems and my school |
| US-04 | Must | AC-09 | Given any language, when I scroll, then I see the basketball achievement and selected learning |
| US-05 As a recruiter I want to reach the author | Must | AC-10 | Given contacts, when I open a profile, then it opens safely in a new tab |
| US-05 | Must | AC-11 | Given any page state, when I inspect it, then there are no forms, private contacts or cookies |
| US-06 As a phone user I want a usable layout | Must | AC-12 | Given 320–1920 px, when I view any language, then nothing overflows |
| US-06 | Must | AC-13 | Given a phone, when I use the menu, then it opens, closes and closes after a selection |
| US-07 As a user with access needs I want readable content | Must | AC-14 | Given any language, when scanned with axe, then there are no violations |
| US-07 | Must | AC-15 | Given the portrait, when read by assistive technology, then it has localised alt text |
| US-08 As the author I want a dependable release | Must | AC-16 | Given a fresh visit, when the page loads, then there are no errors or third-party requests |
| US-08 | Should | AC-17 | Given blocked storage or no JavaScript, or the 404 page, then a useful result is shown |
| US-08 | Must | AC-18 | Given KK or RU, when I read labels, then none are left untranslated |
| US-08 | Should | AC-19 | Given a shared link, then own favicon and preview image are available |
| US-08 | Must | AC-20 | Given the production build, when measured, then Lighthouse performance is at least 90 |
| US-08 | Must | AC-21 | Given the repository, when checks run, then type check, lint and build pass |
| US-08 | Must | AC-22 | Given production dependencies, when audited, then no known vulnerabilities are reported |
| US-08 | Must | AC-23 | Given the public URL, when opened over HTTPS, then all languages, paths and assets work |

## Prioritised backlog and iterations

| Iteration | Date | Delivered | Priority |
|---|---|---|---|
| 1 (Bolt.new versions 1–6) | 30 Nov | First version, real name and education, three projects, profile links, email and form removed | Must |
| 2 (Bolt.new versions 7–8, publication) | 5 Dec | Portrait, interests, publication on bolt.host | Must / Should |
| 3 (quality iteration, repository) | 5 Dec | Achievement, full translation, accessibility, privacy of photo, metadata, dependencies, tests, documentation | Must |
| 4 (open) | by 6 Dec | InfinityFree deployment, public tests, manual user test, cross-browser check | Must |
| Later | – | Downloadable CV, project repository links | Could |

## Changes after teacher supervision checkpoints

| Checkpoint | Date | Feedback received | Change made |
|---|---|---|---|
| 01 Requirements | [TO COMPLETE] | [TO COMPLETE] | [TO COMPLETE] |
| 02 Design | [TO COMPLETE] | [TO COMPLETE] | [TO COMPLETE] |
| 03 Prototype | [TO COMPLETE] | [TO COMPLETE] | [TO COMPLETE] |
| 04 Quality | [TO COMPLETE] | [TO COMPLETE] | [TO COMPLETE] |
| 05 Launch | [TO COMPLETE] | [TO COMPLETE] | [TO COMPLETE] |
