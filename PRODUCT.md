# FNF Branding

<!-- impeccable:product-schema 1 -->

## Platform
web

## Users and purpose
A one-time, two-hour introduction to branding for three beginners together, sharing a screen and working with paper and pens. Confirmed by the owner on December 12, 2026, for the following day's session. The owner explicitly authorized replacing the previous website's content from top to bottom.

The session ends with three rough brand concepts, peer interpretations, and one reasoned revision per person. It introduces branding; it does not produce a complete professional brand strategy or validate a business.

## Session
Eight activities plus a five-minute break total 120 minutes:
1. Tell us without naming it — 8 minutes.
2. Same name. Different feeling — 10 minutes.
3. Wait. What did you see? — 12 minutes.
4. One shop. Three different people — 18 minutes.
5. Your brand opens its mouth — 12 minutes.
6. Break — 5 minutes.
7. Make your first version — 25 minutes.
8. Let someone misunderstand it — 20 minutes.
9. Keep this. Change that — 10 minutes.

Each person develops a fictional late-night toast shop for a different customer situation. The supplied situations and encounter stories are practice material, not research. Ambiguous design specimens are original fictional drawings, not a gallery of factual claims about real businesses.

## Content and interaction principles
- Give each activity clear actions, a time suggestion, a discussion prompt, a short takeaway, and optional facilitator guidance.
- Write privately before discussing; give all three people a turn.
- Keep every activity unlocked. Timers are optional, pausable, adjustable, and never auto-advance.
- Paper is a complete way to participate; digital notes and the shared type/color sketch are optional.
- Make intentions and interpretations visible without taste scores, personality scores, or simulated audience research.
- A handwritten name or wordmark is enough. Drawing ability should not determine participation.
- Preserve the FNF Branding name and fnfbranding.com domain. No expansion of the initials has been established.
- Preserve browser data under previous storage keys without displaying the retired course.

## Implementation
Plain HTML, CSS, and JavaScript. GitHub Pages publishes the repository root from main. CNAME and .nojekyll remain in the remote repository.
- curriculum.js: complete workshop data and source acknowledgments.
- app.js: routes, optional timers, encounters, specimen reveals, shared design sketch, rotation, notes, exports.
- styles.css: responsive visual system, reduced motion, basic print styling.
- print-pack.html: self-contained five-page print pack.
- session-offline.html: generated self-contained offline copy.
- build-print.mjs and build-offline.mjs: regenerate those outputs after source edits.

Session data uses fnf-session-v1 localStorage. Optional participant names, timer state, takeaways, and the shared sketch are browser-local and do not sync. Blocked storage leaves the session and export usable. Existing fnf-branding-v2 and brand-playground-v1 data are not read, changed, or deleted.

## Verification
node --check app.js
node --check curriculum.js
node build-print.mjs
node build-offline.mjs
node verify.mjs

The VM harness checks routes, schedule, timer behavior/recovery, reveal independence, contrast, notes and export, safe rendering, storage failures, and print-pack structure. Browser checks are additionally required for visible layouts and native interactions. No certified accessibility conformance is claimed.

## Reference material
Public material from Just Creative and Brand Master Academy informed the connection between audience, positioning, personality, and expression. Bored Panda inspired the perception exercise; the specimens are independently drawn. Design Council and IDEO.org Design Kit informed exploration, feedback, and revision. Exact links and adaptations appear on the Sources route.
