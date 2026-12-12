# FNF Branding

## Product

A chapter-based place to learn design through small, editable experiments. The current scope is exactly one chapter, Web design. It replaces the former facilitated branding workshop. A visitor may work alone at their own pace, or take turns with friends. The FNF name and fnfbranding.com domain remain.

## Current chapter

Ten original experiments: HTML content, semantic structure, color and contrast, typography, box model, CSS Grid, responsive design, JavaScript events, transitions and reduced motion, and a final one-page website. Total suggested time: 100 minutes. Every experiment is unlocked.

Each lesson has an explanation, a clear change to try, a hint, working code, immediate feedback, an optional suggested edit, a reflection question, and a relevant MDN reference. HTML/CSS/JS file tabs share a live sandboxed preview with manual Run, optional auto update, phone width, focus view, reset with undo, local drafts, and standalone HTML export.

## Design

Use a compact coding-desk interface for beginners sharing a laptop. A graphite and forest-green shell, lime chapter cover, coral instructional accents, mint code controls, and blue preview controls distinguish the learning surfaces. Bold sans-serif display type and monospace controls replace the former editorial landing-page treatment. Desktop lessons fill the viewport with independently scrolling instructions, highlighted editable code, and live preview. The chapter selector opens in an accessible dialog. Tablet and phone layouts flow vertically. Preserve FNF's name, lessons, drafts and domain; keep the reference credit. Avoid placeholder chapters, scores or gamified gates.

## Implementation

Buildless HTML, CSS, JavaScript. GitHub Pages publishes the repository root from main. CNAME and .nojekyll remain. curriculum.js holds the chapter data; app.js owns routes, drafts, editor and preview; styles.css is responsive; build-offline.mjs emits a self-contained session-offline.html; verify.mjs checks content and functional contracts. Browser QA verifies native editing, iframe execution, resizing, reset, storage recovery, and export.

Browser-local fnf-chapters-v1 stores drafts, notes, progress and last experiment. Other storage keys remain untouched. Storage errors leave in-memory work usable and downloads available. Code is never evaluated in the application origin: iframe sandbox allows scripts but omits same-origin access. Preview CSP disables network access. Standalone export intentionally has no preview restrictions.

## Sources

Demoland (https://demoland.gdwithgd.com) is the teaching-model reference, with credit on About. No copied lesson text, UI assets, or code. MDN Web Docs informs technical explanations and is linked per lesson. Fictional businesses and gatherings connect design choices with intentions and audience interpretation.
