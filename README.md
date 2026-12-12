# FNF Branding
[fnfbranding.com](https://fnfbranding.com) now runs a two-hour, three-person introduction to branding.

One shared screen, paper and pens. Eight activities and a break connect remembered encounters, service experience, unintended readings, customer situations, voice, identity, peer feedback, and revision. Each person makes a rough concept for a late-night toast shop.

## Run the session
- Open the session overview and optionally enter three first names.
- Prepare three worksheets and pens, plus scratch paper. The five-page print pack contains three worksheets, customer cards, and a facilitator run sheet.
- No printer is required. Blank paper and the on-screen customer situations work too.
- Use the optional activity timers when ready. They pause when navigating away; they can be extended or reset and do not auto-advance.
- In feedback, rotate maker, visitor, and observer. Each person gets five minutes; reserve the last five minutes for revision.
- Photograph the sheets and export optional digital takeaways before leaving.

The offline session and print pack can be downloaded from Paper & preparation. Save both HTML files in one folder and open session-offline.html in a browser.

## Development
No build dependencies or packages.
- index.html: shell and navigation.
- curriculum.js: session content.
- app.js: interactions and local state.
- styles.css: responsive and reduced-motion styling.
- build-print.mjs: generates the five-page print-pack.html.
- build-offline.mjs: generates session-offline.html with embedded assets and system fonts.
- verify.mjs: functional checks.
- preview.mjs: development server at http://127.0.0.1:4174.

Run:
    node --check app.js
    node --check curriculum.js
    node build-print.mjs
    node build-offline.mjs
    node verify.mjs

Regenerate the print pack after workshop-data changes, and the offline copy after any HTML, CSS, or JavaScript changes.

## Data
Optional names, takeaways, timer state, and shared sketch choices use fnf-session-v1 localStorage on this browser only. Storage failures leave the session usable in memory and export remains available. Previous storage keys are untouched. No account, server, shared-phone synchronization, analytics, or simulated customer scoring is involved.

All businesses, customer situations, and design specimens are fictional. Peer reactions are learning material, not market validation. The shared type/color sketch measures only its main text/background contrast pair.

## Hosting and credits
GitHub Pages publishes main from the repository root. Preserve CNAME and .nojekyll.

The Sources route links to Just Creative, Brand Master Academy's public curriculum, Bored Panda, Design Council, and IDEO.org Design Kit, and explains how their principles informed the independent activities.
