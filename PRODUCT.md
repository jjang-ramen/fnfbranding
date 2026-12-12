# FNF Branding

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

The primary audience is people new to both branding and design. This audience was explicitly confirmed by the project owner during initialization on December 12, 2026.

The confirmed learner job is to start with an audience and a promise, create a small brand identity, then explain and test the choices made. Prior professional design experience is not assumed.

## Product Purpose

FNF Branding helps beginners learn the fundamentals of branding, approach a branding project as a designer, and practise basic design decisions through approachable, interactive exercises.

The learning goal is a small identity supported by clear reasoning: who it serves, what it promises, how its experience and expression support that promise, and what another person actually understands from it. This is a product goal, not a claim of measured learning outcomes.

## Positioning

The teaching mechanism connects audience perceptions and delivered experiences with strategy, typography, color, hierarchy, voice, and identity systems. Learners change something, compare the effect, record their reasoning, and test their interpretation with another person.

Short prompts sit beside live experiments. Optional explanations and longer readings provide context. Shared fictional clients connect the thinking and making exercises.

## Operating Context

- Public website: https://fnfbranding.com.
- Public source repository: https://github.com/jjang-ramen/fnfbranding.
- Learners use a desktop or phone browser for self-directed practice.
- A recommended beginner route starts with a four-minute comparison of two café encounters. Books and experiments also remain independently accessible.
- Learners can keep notes and experiment versions in a browser-local notebook, export their work, and use fictional practice briefs to apply what they learn.

## Capabilities and Constraints

The existing implementation uses plain HTML, CSS, and JavaScript with hash-based navigation. GitHub Pages publishes the repository root from `main`, with `CNAME` and `.nojekyll` supporting the current custom-domain setup.

Current capabilities:

- Six books, eight interactive experiments, and twelve contextual readings.
- Experiments in perception, promise consistency, audience needs, type, color, hierarchy, tone of voice, and identity systems.
- Pinned visual comparisons and calculated text/background contrast.
- An identity system shown across a poster, information card, and mobile-page sketch.
- Six fictional clients combined with practice constraints.
- Poster SVG, brief text, and Markdown notebook exports.

The current website is freely accessible without an account. Notes, rewrites, and saved versions use browser-local storage and do not sync across devices. Preserve existing learner data, exports, and migration from the earlier Brand Playground storage format when changing the implementation.

Practice clients and scenarios are fictional. Scenario feedback must stay distinguishable from real audience research. Do not invent customer responses, learning statistics, testimonials, or measured personality scores. Design specimens are learning sketches; the mobile specimen is not a booking service.

Development entry: `node preview.mjs`. Existing functional verification: `node --check app.js`, `node --check curriculum.js`, and `node verify.mjs`. Browser inspection remains necessary for rendered layout and interaction checks.

## Brand Commitments

- Use the name **FNF Branding** and the domain **fnfbranding.com**. No expansion of the initials has been established.
- Keep the tone natural, informal, encouraging, and understandable to beginners.
- Preserve the user's commitment to learning through play and approachable experimentation, inspired by Gabriel Drozdov's GD with GD and DEMOLAND.
- The accepted book-based exploration and café comparison are part of the current learning experience. Refinement should preserve its approachable character; a replacement direction requires an explicit redesign request.
- Credit the inspirations while keeping FNF's examples, writing, and implementation independent.
- Connect branding to the impressions people form through the complete experience. The conceptual starting point is Marty Neumeier's conversation with Chris Do / The Futur, supplied by the owner.

## Evidence on Hand

- `app.js`: current learning structure, fictional scenarios, practice briefs, interactions, and notebook behavior.
- `curriculum.js`: the twelve contextual readings.
- `docs/presenter-script.md`: the natural spoken introduction to branding and a designer's approach.
- `README.md`: implementation, learning approach, and development documentation.
- Owner-supplied references: https://gdwithgd.com, https://demoland.gdwithgd.com, and https://www.youtube.com/watch?v=sO4te2QNsHY&t=90s.
- The recent homepage review and follow-up browser checks are stored under `.impeccable/critique/`. They are internal quality evidence, not learner research.

## Product Principles

1. Start with people, their situation, and a credible promise; connect design decisions to that purpose.
2. Teach through small, reversible experiments with visible consequences.
3. Invite learners to observe, interpret, explain, and ask real people what they understood.
4. Offer a clear beginner starting point while keeping exploration open.
5. Keep the experience low-pressure, with plain language and guidance available when needed.

## Accessibility & Inclusion

Preserve keyboard operation, visible focus on every surface, meaningful control labels, logical reading order, and native interactive elements where appropriate. Support responsive use on phones and desktops, readable text contrast, reduced-motion preferences, and forgiving touch targets.

Recent checks cover keyboard entry, receipt switching, navigation targets, and layouts at desktop and 320px/390px phone widths. Screen-reader announcement reliability, zoom coverage, and broader assistive-technology validation remain to be checked; do not claim certified accessibility conformance.

## Open Decisions

Secondary audiences, including classroom teaching use, have not been established. No measured learner outcomes or formal assessment model have been confirmed.
