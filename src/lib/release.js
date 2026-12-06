// Release switches. The live site is deployed by hand from main, so each launch is a small branch that
// flips one switch and moves one page out of src/app/_hold (see docs/RELEASES.md).
//   release/9-dec-initiative : SHOW_INITIATIVE -> true, move _hold/programmes/page.js to programmes/page.js
//   release/2-jan-workshop   : SHOW_WORKSHOP   -> true, move _hold/programmes/posh-workshop to programmes/posh-workshop
// The review preview (NEXT_PUBLIC_REVIEW_PREVIEW=1) always shows both.
const PREVIEW = process.env.NEXT_PUBLIC_REVIEW_PREVIEW === "1";
export const SHOW_INITIATIVE = PREVIEW || false;
export const SHOW_WORKSHOP = PREVIEW || false;
