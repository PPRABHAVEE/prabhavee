#!/bin/sh
# Builds the review preview (every held page visible, noindex) into ./out, then puts the held files back.
# Usage: sh scripts/build-preview.sh   (run from the repo root)
set -e
HOLD=src/app/_hold/programmes
restore() {
  [ -f src/app/programmes/page.js ] && [ -d $HOLD ] && mv src/app/programmes/page.js $HOLD/page.js
  [ -d src/app/programmes/posh-workshop ] && [ -d $HOLD ] && mv src/app/programmes/posh-workshop $HOLD/posh-workshop
  [ -f public/docs/governance-workplace-dignity-initiative-2027.pdf ] && [ -f holding/governance-workplace-dignity-initiative-2027.pdf ] && rm public/docs/governance-workplace-dignity-initiative-2027.pdf || true
  [ -d src/app/programmes ] && rmdir src/app/programmes 2>/dev/null || true
}
trap restore EXIT
# only move what is still held (after a release branch is merged, the file is already in place)
mkdir -p src/app/programmes
[ -f $HOLD/page.js ] && mv $HOLD/page.js src/app/programmes/page.js || true
[ -d $HOLD/posh-workshop ] && mv $HOLD/posh-workshop src/app/programmes/posh-workshop || true
[ -f holding/governance-workplace-dignity-initiative-2027.pdf ] && cp holding/governance-workplace-dignity-initiative-2027.pdf public/docs/ || true
rm -rf out
NEXT_PUBLIC_REVIEW_PREVIEW=1 npm run build
