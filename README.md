# FNF Branding

[fnfbranding.com](https://fnfbranding.com) is an open playground for learning branding and design. A little theory, a lot of trying.

## The approach

Six books connect perception, audience, and a credible promise with visual and verbal choices. Each experiment puts a short prompt beside something the learner can change. Reflection and real audience testing matter more than completing a checklist. The twelve longer readings remain available for context.

### Eight experiments

- **Same logo. Different story.** Compare two café encounters and record your own impressions.
- **Something doesn’t add up.** Investigate touchpoints that contradict a service promise.
- **Who’s this actually for?** Connect a specific need with an offer that could help.
- **These letters have opinions.** Change type, scale, and spacing; pin a version for comparison.
- **Nice colors. Can I read it?** Assign color roles, swap them, and measure actual text contrast.
- **Everybody’s shouting.** Compare the hierarchy of a workshop poster.
- **Read the room.** Change the tone of a welcome, an instruction, and an apology; write your own version.
- **Cousins, not identical twins.** Apply shared decisions to a poster, an information card, and a mobile sketch.

The brief machine combines six fictional clients with six constraints. Loading a brief changes the identity and content across all three system specimens. Poster SVG, brief text, and Markdown notebook exports work without an account.

## Data and privacy

Everything runs in the browser, without a backend or AI scoring. Notes, rewrites, pinned versions, and saved experiments use `fnf-branding-v2` localStorage. Existing `brand-playground-v1` reading notes, completion, and saved sketches migrate on first use without deleting the old data. Storage failure leaves the session usable and shows an export reminder. Data does not sync between devices.

All clients and audience scenarios are fictional. Suggested responses are explanations for the supplied scenarios, not customer research or a universal aesthetic judgment. System specimens are visual learning sketches, not functioning shops. SVG exports use system font names; installed fonts affect appearance.

## Files and checks

Plain HTML, CSS, and JavaScript. No build or packages required.

- `index.html`: shell and accessible navigation.
- `app.js`: books, experiments, state migration, interactions, and downloads.
- `curriculum.js`: the twelve preserved reading lessons.
- `styles.css`: responsive design, specimen layouts, and reduced-motion support.
- `docs/presenter-script.md`: the original natural spoken introduction.
- `CNAME` and `.nojekyll`: GitHub Pages configuration.

```sh
node --check app.js
node --check curriculum.js
node verify.mjs
node preview.mjs
```

Preview runs at `http://127.0.0.1:4174`. Verification exercises all routes, saved state, reasoning feedback, version comparison, contrast math, rewrites, brief import, downloads, safe rendering, legacy migration, malformed storage, and blocked storage. It uses a minimal DOM substitute; browser checks are also needed for visual layout and native interactions.

## Publishing

GitHub Pages publishes the `main` branch from the repository root. The custom domain is `fnfbranding.com`; HTTPS is enforced. Keep `curriculum.js` alongside `app.js` when publishing. The site uses Google Fonts, with local fallbacks.

## Inspiration and credits

The central teaching idea draws on [Marty Neumeier in conversation with Chris Do / The Futur](https://www.youtube.com/watch?v=sO4te2QNsHY): a brand is the impression people form through the full experience, and a logo is one tool.

The book navigation and live learning approach take inspiration from Gabriel Drozdov’s [GD with GD](https://gdwithgd.com) and [DEMOLAND](https://demoland.gdwithgd.com). FNF is independent, with its own design, examples, and exercises. These sources are also credited on the site’s About page.
