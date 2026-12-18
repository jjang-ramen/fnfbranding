# FNF Branding

## Product and audience

A self-guided design playground for complete beginners. Web design is split into five books covering HTML, CSS, JavaScript, p5.js and Three.js. A person can learn alone or take turns with friends. Preserve FNF's name, domain, and compact, dark coding-desk design.

## Branding

Book 06, Brand Strategy, starts the four-book Side B project with four chapters and twelve exercises. Two audiences keep independent drafts. The learner chooses a visitor, compares alternatives, tests a promise and hands off a design brief. Keep visitor replies labeled as fictional or supplied by a reader. Preserve user-authored text as plain text, and keep the handoff to either design book optional.

Book 07, Color Theory, works without coding. Its four chapters and twelve exercises use the book index, lesson controls and progress system. Color controls replace the source editor and artwork replaces the iframe. It covers HSL and color relationships, light and ink, perception and luminance, studio comparisons, and testing a palette against a concrete audience brief. Keep the exercises usable on screen or by a small group. The numeric check applies to solid sRGB text pairs only.

Book 08, Typography, uses the same desk. Its four chapters and twelve exercises build from letterforms through spacing and hierarchy to a Side B wordmark, poster, ticket and reading test. Keep examples usable without external font requests. Never overwrite Color Theory when borrowing its palette. The Branding shelf links to all four books at /branding/.

Book 09, Naming & Voice, brings an optional strategy brief into a name workshop. The two visits have separate shortlists, test responses and writing guides. The name chosen in exercise 06 is a snapshot. A learner can explicitly apply it in the palette or wordmark exercise, which copies the text while preserving other design decisions. Name testing here is feedback from the learner or reader, with no automated grading or name availability checks.

## Learning contract

Start from the super-fundamentals. HTML begins with one p element and no styling or script. CSS begins with one selector and one color declaration. JavaScript begins with one printed message, no HTML, no CSS and no DOM helpers. Each starter may use concepts introduced earlier in its learning path plus concepts explained in that exact exercise. Do not add visual polish or convenience code at the expense of this rule.

HTML: 20 exercises in five chapters, covering elements, emphasis/lists, attributes/links/IDs, pictures/controls, and page structure/project.

CSS: 25 exercises in six chapters, covering rules, type, spacing/boxes, combining rules, first layouts, and screens/states/project. CSS assumes the HTML book. Explain fr as relative shares and repeat as a repeated column description.

JavaScript: 24 exercises in six chapters, covering output, variables, choices/lists, functions/loops, objects/page access, and events/project. Exercises 1–18 are console-first. DOM access starts at 19. Named functions precede event listeners. Do not use arrow functions or anonymous callbacks in these starters. HTML and selector knowledge is stated as a prerequisite before the webpage chapter.

The creative books each offer 16 exercises in four chapters after JavaScript. Either can be studied first. p5.js grows a dot into a drawing tool. Three.js begins with one object and transfers responsibility for building and rendering the scene in stages.

Each exercise needs an explanation, code guide, prediction, concrete task, hint, expected result, reflection, and relevant reference. Keep all exercises unlocked. Marking an exercise as tried records participation, not a grade or proof of mastery.

## Implementation

Static HTML/CSS/JavaScript on GitHub Pages, publishing main at the root. routes.js supplies clean paths and preserves legacy bookmarks. Regenerate nested index.html files with node build-pages.mjs after editing routes, the curriculum or the root template. curriculum.js contains books and chapters; five lessons-*.js files contain authored exercises. app.js supplies book/chapter/lesson routes, relevant file tabs only, syntax coloring, sandboxed preview and printed output, reset with undo, progress, reflections and downloads. Regenerate session-offline.html after every source change.

Use fnf-books-v1 for the new course. Leave previous storage keys untouched. Older valid drafts can be copied into Free play from About. Use distinct lesson IDs so previous advanced code cannot appear in a new elementary starter. No server, account, sync, analytics or simulated grading.

## Verification

verify.mjs checks prerequisite order, HTML tag/attribute and CSS property introduction order, minimal early starters, starter JavaScript execution, page interactions, all book/chapter/lesson routes, hidden future tabs, safe output and highlighting, stale-message rejection, image embedding, full-document/anchor exports, reset recovery and storage failures. Browser QA checks live output, editing, anchors, the final counter, book navigation, responsive layout and export.

## Sources

Demoland (https://demoland.gdwithgd.com) is a teaching-model reference, credited on About. MDN Web Docs is the technical reference. The sequence, explanations, starters and images are original. No copied exercise text, assets or code from Demoland.
