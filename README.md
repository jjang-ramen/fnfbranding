# FNF Branding

The source for **fnfbranding.com**: a playful introduction to branding and design fundamentals. The learning space is called Brand Playground.

## What is here

- Twelve lessons about brand foundations, audience, positioning, type, color, layout, voice, and identity systems.
- A dark, pixel-patterned bookshop homepage inspired by the approachable teaching of GD with GD and DEMOLAND.
- An interactive identity studio, fictional practice briefs, and an exportable browser-local notebook.
- A natural spoken introduction in [docs/presenter-script.md](docs/presenter-script.md), matched to the 18-slide introductory lesson.

All lesson examples and practice clients are fictional. Notes and sketches stay in the current browser and do not sync across devices. Use the notebook export to keep a copy.

## Files

- `index.html` is the page shell.
- `styles.css` defines the visual design.
- `app.js` contains lessons, exercises, and browser interactions.
- `CNAME` records the intended custom domain.
- `.nojekyll` keeps the publishing source as plain static files.

## Preview and check

No package installation or build is needed. With Node.js installed:

```sh
node preview.mjs
```

Open `http://127.0.0.1:4174`. To run the functional checks:

```sh
node --check app.js
node verify.mjs
```

The checks cover route rendering, curriculum links, filtering, safe note rendering, quiz responses, completion tracking, sketch saving, and the brief-to-studio flow. They use a minimal DOM substitute and do not replace visual browser testing.

## GitHub Pages

Publish from the `main` branch and the repository root in **Settings → Pages**. Set the custom domain to `fnfbranding.com` in those settings. A CNAME file alone does not enable Pages or configure the domain.

At the DNS provider, the intended apex A records are:

| Type | Host | Value |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | jjang-ramen.github.io |

Preserve unrelated DNS records such as mail records. Replace conflicting website parking records only after identifying them. Verify the domain and check GitHub's DNS result before enabling HTTPS when the certificate becomes available.

Setup instructions: [GitHub Pages custom domains](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

## Credits

The teaching-through-play approach is inspired by Gabriel Drozdov's [GD with GD](https://gdwithgd.com) and [DEMOLAND](https://demoland.gdwithgd.com). The introduction also takes conceptual inspiration from [Marty Neumeier in conversation with Chris Do / The Futur](https://www.youtube.com/watch?v=sO4te2QNsHY). The site design, curriculum, fictional examples, and exercises are independent work for this project.

Studio exports are learning sketches. A production identity requires further testing, appropriate font licenses, and checks for existing names and marks.
