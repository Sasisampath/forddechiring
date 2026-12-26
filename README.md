# Ford Chennai Hiring — Product with Sasi

Mobile-first independent career resource based on five recent official Ford Chennai listings for 22–25 December 2026. Reuses the original Growfin design, typography, CSS components, avatar, and favicon from https://github.com/sksasikumar0712-cell/growfindec.

## Verification — 26 December 2026

Ford's search-indexed official careers listings corroborated all five titles, locations, posting dates and listed work modes (no mode was stated for DES Project Manager). However, the live careers page loaded blank, so no direct application URLs or live acceptance statuses were confirmed. All five cards explicitly link to the official careers portal rather than invented job IDs. No roles are marked confirmed active. Experience for the first two roles is labelled previously reported and unconfirmed. No salaries, fresher claims or additional unverified roles were added. The reported workforce number comes from the supplied research. The hero uses the reference's clean blue design rather than unverified imagery.

The source URL for each indexed listing is in jobs.json. Closed older roles were not added. Recheck availability and eligibility before applying.

## Deploy
Import this repository into Vercel. Use Other framework, root directory ./, blank install and build commands, output directory ".". vercel.json already provides a dependency-free static configuration. No Next.js build or routes manifest, server, API, or environment variables.

## Maintain
Edit jobs.json. Set listingStatus to confirmed-active only after an individual official application page and its open status are checked, set applicationUrl to that URL and update lastChecked. Set closed for expired roles (excluded from generated cards). Update the verification notice in scripts/template.html as the evidence changes; update absolute cover URLs if the Vercel deployment domain differs. Run node scripts/build.mjs and commit index.html along with your changes. Use python3 -m http.server 8080 to preview. Original avatar and favicon from the Growfin reference. No tracking or external script dependencies.
