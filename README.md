# FNF Branding / nine beginner books

The Branding shelf at /branding/ links to Brand Strategy, Color Theory, Typography and Naming & Voice. Book 06 at /strategy/ has four chapters with 12 exercises on audience discovery, positioning, personality and testing. Side B’s Sunday and Midnight drafts, including the chosen promise and the reader’s response, live in fnf-strategy-v1. Exercise 12 prepares a printable brief and a plain text download. Color Theory and Typography can read the brief and adopt the audience on request without replacing the current design. All four books also work independently.

Book 07, Color Theory, shares the shelf, chapter filters, progress, notes and exercise desk with the coding books. Legacy #branding/color links open the matching overview or chapter. Four chapters contain 12 interactive exercises, a Side B record shop brief, contrast proofs, a blind critique view, and SVG and text exports. The book files color.js and color.css also ship in the offline edition. Color controls, notes and one alternate palette use fnf-color-v1 in this browser.

Book 08 at /typography/ introduces letterforms, spacing and reading order in four chapters of three exercises each. Side B's wordmark travels to a poster and a ticket. Exercise 11 can copy the three swatches from Color Theory. It never writes to that book. Exercise 12 includes a timed or untimed review, two sets of notes, SVG artwork and text export. The desk saves these choices in fnf-type-v1. System serif, sans serif and monospace fonts keep the book available offline. SVG text stays editable and can vary by device.

Book 09 at /naming/ develops names and a writing voice in 12 exercises across four chapters. Use a sample audience or copy audience, promise and suggested voice from the strategy brief. The browser keeps Sunday and Midnight drafts in fnf-naming-v1. Exercise 06 saves a name separately from the working shortlist. Exercise 12 downloads a plain text guide and a scalable SVG sign. The palette and wordmark lessons can copy a chosen name on request. Each keeps its own copy until the learner imports another or chooses Use Side B.

The coding course has 101 exercises in 25 chapters across HTML (20 / 5), CSS (25 / 6), JavaScript (24 / 6), p5.js (16 / 4) and Three.js (16 / 4). Each book starts at its fundamentals and builds a sequence of prerequisites. All exercises remain open for revisiting.

Each exercise includes an explanation, a new-code guide, a prediction prompt, a specific edit, a hint, an expected result, a reflection, and an optional suggested edit. Starter files contain only concepts introduced earlier or explained in that exercise. Early HTML has no CSS or JavaScript. CSS uses previously taught HTML. JavaScript begins with console output; webpage access starts at exercise 19, and events come after named functions. There are no arrow functions, CSS resets, imported fonts, framework APIs, or unexplained convenience helpers in the starters.

## Files and commands

- curriculum.js: book/chapter metadata, lesson helper, two original image fixtures.
- lessons-html.js, lessons-css.js, lessons-js.js: authored exercise data and code.
- creative.js, lessons-p5.js and lessons-three.js supply the creative books and their runtime. The desk gradually hands setup code to Three.js learners.
- strategy.js, strategy-lessons.js and strategy.css provide the project data, controls, live brief, print styling and handoff.
- typography.js, type-lessons.js and typography.css supply the type studio, its lesson records and the accompanying visual studies.
- naming.js, naming-lessons.js and naming.css supply the name workshop, recall test and writing guide. The ShopName helper in color.js is shared by the three design desks.
- routes.js maps the curriculum to shareable paths. app.js handles browser navigation, the editor, sandbox, console output, drafts and export.
- build-pages.mjs generates the nested index.html files for GitHub Pages using the root index.html as a template.
- styles.css: the existing coding-desk design with book and output views.
- build-offline.mjs: regenerate session-offline.html after source changes.
- verify.mjs: curriculum ordering and runtime checks.

Run node --check on app.js and all curriculum files, then run `node build-pages.mjs`, `node build-offline.mjs` and `node verify.mjs`. node preview.mjs serves http://127.0.0.1:4174 when local preview is available.

## Public links

Each book lives at its own path, such as `/naming/`. Chapters use `/naming/chapter/tests/` and exercises use `/naming/recall/`. Lesson IDs still identify drafts and progress. Keep IDs stable when revising titles. Old links such as `/?revision=3a089a4b#lesson/naming-recall` are upgraded in place. The offline edition keeps fragment navigation, including when served over HTTP.

After editing the root template, curriculum or routes, run `node build-pages.mjs` and commit the generated directories along with the sources. Run `node build-pages.mjs --check` to detect stale or missing entries. Static entries let shared URLs and browser refreshes load directly without a custom error page. If retiring a URL, keep a working route for existing bookmarks.

## Preview and export

The iframe allows scripts but not same-origin access. CSP blocks network requests, external scripts, fonts, forms, and embeds. The two image fixtures are embedded by the workspace so learners can use readable file paths. Same-page fragment links are adapted only in the preview to about:srcdoc fragments; exports keep ordinary #target links. Printed output and errors use a source-checked, run-scoped message channel and text nodes. Old runs cannot append output to a newer run.

HTML and CSS exercises download self-contained HTML. Early console-only JavaScript exercises download a .js source file; later page exercises download HTML. No preview reporter or preview-only policy is included in exports. This is an introductory small-page editor, not a complete development environment or exhaustive HTML/CSS validator.

The desk loads a local copy of each library on first use and embeds it in the isolated preview and exported HTML. For file:// use session-offline.html, which includes both. Downloading saves the sketch program, not a snapshot. Three.js uses WebGL.

The vendor directory contains p5.js 1.11.10 (LGPL 2.1, from cdnjs, source https://github.com/processing/p5.js/tree/v1.11.10) and Three.js r160 (MIT, https://github.com/mrdoob/three.js/tree/r160). License texts accompany the distributions. Rebuild the offline edition after changing them.

## Saved work

The new course uses fnf-books-v1 in localStorage. It saves drafts, reflections, progress and the last exercise in each book. Previous course storage remains unchanged. Valid older drafts are available from About as copies opened in Free play. The new lesson IDs prevent old complex starters from being restored into elementary exercises. Blocked storage leaves in-memory editing and download usable.

GitHub Pages publishes main from the root at fnfbranding.com. Preserve CNAME and .nojekyll. The repo-backed source is the durable project copy.

## Credits

Demoland by GD with GD inspired editable examples and immediate feedback. MDN Web Docs supplies the technical references. The sequence, explanations, starter code, fixture images and interface are independently made for FNF.
