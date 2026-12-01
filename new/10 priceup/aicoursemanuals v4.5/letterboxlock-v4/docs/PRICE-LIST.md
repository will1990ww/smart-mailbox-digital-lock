# Price list (approved by the owner, December 2026)

All prices include the lock **and** installation. Source of truth: `src/data/catalog.mjs` (`price`). Every page, the Chinese pages, the quote-form estimate and the structured data read from that file.

| Lock | Type | Installed price | Previous (V4.4) |
|---|---|---|---|
| P1 Traditional Key Lock | Key | **S$75** | S$50 |
| P2 Battery-Free Combination | Combination | **S$75** | S$50 |
| P3 Combination + Backup Key | Combination | **S$80** | S$55 |
| P4 WT Digital Touch-PIN Lock | Digital | **S$85** | S$60 |
| P5 Ergonomic Combination | Combination | **S$85** | S$60 |
| P6 Zinc Alloy Combination | Combination | **S$90** | S$65 |
| P7 Horizontal Digital | Digital | **S$90** | S$65 |
| P8 4-Digit High Security | Combination | **S$100** | S$75 |
| P9 4-Digit Zinc Alloy | Combination | **S$120** | S$85 |

**Range:** S$75–S$120 (was S$50–S$85).

## Extras (unchanged, in `src/data/business.mjs`)
| Extra | Price |
|---|---|
| Opening a locked box / lost key | +S$25 per unit |
| Jammed or seized lock | from S$25 |
| Urgent visit | +S$10 per visit |
| Bulk | 5% off locks from 5 units, 10% from 10, written quote from 20 |

## Prices that changed automatically
| Where | Now |
|---|---|
| Home title and hero | "Installed from S$75" |
| Lost key page | "Opened & Replaced from S$100" (S$75 lock + S$25 opening) |
| Digital lock page description | "from S$85" (P4) |
| Price page examples | P2 S$75 · lost key S$100 · lost key urgent S$110 · 5 neighbours S$356.25 |
| Business price range (search engines) | S$75–S$120 |

To change a price later: edit `price` in `src/data/catalog.mjs`, run `npm run verify`, commit and push.
