# Staged releases (prabhaveepfsi.org)

The live site is deployed by hand from `main`. `main` holds only what is meant to be live today.
Held pages sit in `src/app/_hold/` (a private folder, so they are not built) and `holding/` (the brochure PDF).
`src/lib/release.js` has the two switches that control the nav tab, footer link, home banner and events card.

| Release | Branch | What it does |
| --- | --- | --- |
| 9 Dec 2026 (night) | `release/9-dec-initiative` | Governance and Workplace Dignity Initiative page, Programmes nav tab, footer link, home banner, events card, brochure, sitemap |
| 17 Dec 2026 (morning; moved from 2 Jan 2027) | `release/2-jan-workshop` | "Professional Practice and Learning" tab and the 2-Day Strategic Capacity Building Workshop page (branched from the 9 Dec branch, so merge that one first) |

To launch: merge the branch into `main` on the day, run `npm run build`, deploy `out/` by hand.
Preview (everything visible, noindex): `sh scripts/build-preview.sh`, then deploy `out/` to the preview project.
Further changes from her go on the branch of the release they belong to.
