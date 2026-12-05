## Defects found and corrected

Baseline (Bolt.new version 8, tested 5 December): 22 of 26 browser tests passed; Lighthouse mobile 96 / 95 / 96 / 92.

| ID | Defect | Correction | Retest |
|---|---|---|---|
| D-01 | Language not remembered | Saved in localStorage | TC-05 |
| D-02 | Untranslated labels | Moved into dictionaries | TC-24 |
| D-03 | Low contrast (49 elements), logo name mismatch | Darker palette, label removed | TC-20 |
| D-04 | bolt.new preview image, no favicon | Own assets and metadata | TC-25 |
| D-05 | index.html said "Computer Science" and "ak" | Localised "Information Systems" metadata | TC-04 |
| D-06 | Recognisable bystanders in portrait | Background blurred | Visual check |
| D-07 | Unused Supabase package, vulnerable dependencies | Removed and updated | npm audit |
| D-08 | Card arrows looked clickable | Removed | TC-09 |
| D-09 | Projects intro said work would appear later | Rewritten | Visual check |
| D-10 | Achievement missing | Added in three languages | TC-11 |

## Security and dependability review

| Item | Result |
|---|---|
| HTTPS | Redirect prepared in .htaccess; verification on InfinityFree pending |
| Input validation | Not applicable: no inputs; stored language value is checked against kk, ru, en |
| Secrets | No keys or passwords found in source; .env is ignored |
| Authentication | Not implemented |
| Dependencies | Production audit: 0 vulnerabilities. Development tools: 12 (1 high, 9 moderate, 2 low) remain after npm audit fix |
| Graceful failure | Blocked storage, disabled JavaScript, 404 page tested |
| Backup | Git history, source archive; keep a second copy in an online repository |
| Known warning | Tailwind reports no utility classes; only its base styles are used |

## Manual user test (with another person)

| Field | Record |
|---|---|
| Tester (initials) and date | [TO COMPLETE] |
| Device and browser | [TO COMPLETE] |
| Task 1: find the previous school | [TO COMPLETE: pass/fail, comment] |
| Task 2: switch to Kazakh and find the achievement | [TO COMPLETE] |
| Task 3: open the GitHub profile on a phone | [TO COMPLETE] |
| Defects reported and corrections | [TO COMPLETE] |

## Cross-browser and hosted checks

| Check | Result |
|---|---|
| Chromium desktop and phone-size viewport (automated) | Passed |
| Firefox | [TO COMPLETE] |
| Safari or a physical phone | [TO COMPLETE] |
| Public HTTPS URL: three languages, links, assets, 404, Kazakh letters | [TO COMPLETE] |
