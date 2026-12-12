# FNF Branding — learning by making

The website is now a chapter-based, self-guided design playground. The first and only chapter is Web design: ten original experiments in HTML, CSS, typography, spacing, layout, responsive design, JavaScript, and motion, ending with a small website of your own.

The interface uses a dark, full-height coding desk on desktop, with instructions, syntax-colored code, and preview visible together. A chapter dialog provides navigation; smaller screens use a stacked layout. The chapter library and palette are original to FNF, inspired by Demoland's practical learning environment.

## Use

Open the chapter and pick any experiment. Edit the HTML, CSS, or JavaScript and watch the live preview. Each experiment offers a task, an explanation, a hint, a reflection prompt, and one optional suggested code edit. Nothing is locked or graded. Free play provides an open-ended editor.

Drafts, notes, and progress use the browser-local fnf-chapters-v1 key. They do not sync. Old workshop storage is untouched. Reset requires confirmation and can be undone before navigation. Download HTML creates a standalone file containing all three code files; it can be opened in a browser or shared. The site itself needs no dependencies or account.

## Development

- node --check app.js
- node --check curriculum.js
- node build-offline.mjs
- node verify.mjs
- node preview.mjs (http://127.0.0.1:4174)

The preview is sandboxed with scripts enabled, without same-origin access. A preview CSP blocks network requests, external scripts, forms, fonts, and embeds. This is a small-page learning editor, not a full project runtime. JavaScript errors appear beneath the preview. CSS and HTML are interpreted by the browser and do not receive exhaustive linting. Downloaded HTML runs as an ordinary local webpage, without the preview-only restrictions.

GitHub Pages publishes the main branch root at fnfbranding.com. Preserve CNAME and .nojekyll. Regenerate session-offline.html after source changes; it is a self-contained offline version of the new chapter website. The old print pack and its builder are retired.

## Credits

Demoland by GD with GD inspired the editable-example and live-feedback teaching approach. Our interface, lesson text, and examples are independent. MDN provides technical reference links. Both are acknowledged on the About page.
