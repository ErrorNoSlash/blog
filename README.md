<picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/banner-m-dark.svg"><source media="(max-width: 600px)" srcset="assets/banner-m-light.svg"><source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.svg"><img src="assets/banner-light.svg" alt="DS-blog - documenting the projects I make, at blog.errornoslash.be" width="100%"></picture>

<p align="center">
  <picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/motd-m-dark.svg"><source media="(max-width: 600px)" srcset="assets/motd-m-light.svg"><source media="(prefers-color-scheme: dark)" srcset="assets/motd-dark.svg"><img src="assets/motd-light.svg" alt="My blog. I made this to document the projects I make." width="100%"></picture>
</p>

<p align="center">
  <a href="https://blog.errornoslash.be"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/link-blog-dark.svg"><img src="assets/link-blog-light.svg" alt="blog" height="40"></picture></a>
  <a href="https://blog.errornoslash.be/atom.xml"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/link-feed-dark.svg"><img src="assets/link-feed-light.svg" alt="feed" height="40"></picture></a>
  <a href="https://github.com/ErrorNoSlash/blog/actions/workflows/blog.yml"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/link-deploys-dark.svg"><img src="assets/link-deploys-light.svg" alt="deploys" height="40"></picture></a>
</p>

<p align="center">
  <picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/terminal-m-dark.svg"><source media="(max-width: 600px)" srcset="assets/terminal-m-light.svg"><source media="(prefers-color-scheme: dark)" srcset="assets/terminal-dark.svg"><img src="assets/terminal-light.svg" alt="A terminal: the posts, the theme, zola serve, zola build and the deploy" width="100%"></picture>
</p>

---

## ✳︎ Posts

<p align="center">
  <a href="https://blog.errornoslash.be/blog/redesign-homelab-v1/"><picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/page-homelab-m-dark.svg"><source media="(max-width: 600px)" srcset="assets/page-homelab-m-light.svg"><source media="(prefers-color-scheme: dark)" srcset="assets/page-homelab-dark.svg"><img src="assets/page-homelab-light.svg" alt="homelab: inside my redesigned homelab" width="50%"></picture></a><a href="https://blog.errornoslash.be/blog/redesign-contact/"><picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/page-contact-m-dark.svg"><source media="(max-width: 600px)" srcset="assets/page-contact-m-light.svg"><source media="(prefers-color-scheme: dark)" srcset="assets/page-contact-dark.svg"><img src="assets/page-contact-light.svg" alt="contact: how i redesigned my contact site" width="50%"></picture></a><br><a href="https://blog.errornoslash.be/blog/how-i-built-this-blog/"><picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/page-blog-m-dark.svg"><source media="(max-width: 600px)" srcset="assets/page-blog-m-light.svg"><source media="(prefers-color-scheme: dark)" srcset="assets/page-blog-dark.svg"><img src="assets/page-blog-light.svg" alt="blog: how i built this blog" width="50%"></picture></a><a href="https://blog.errornoslash.be/archive/"><picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/page-archive-m-dark.svg"><source media="(max-width: 600px)" srcset="assets/page-archive-m-light.svg"><source media="(prefers-color-scheme: dark)" srcset="assets/page-archive-dark.svg"><img src="assets/page-archive-light.svg" alt="archive: every post, by year" width="50%"></picture></a>
</p>

## ✳︎ How it works

<p align="center">
  <a href="https://blog.errornoslash.be"><picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/how-it-works-m-dark.svg"><source media="(max-width: 600px)" srcset="assets/how-it-works-m-light.svg"><source media="(prefers-color-scheme: dark)" srcset="assets/how-it-works-dark.svg"><img src="assets/how-it-works-light.svg" alt="How it works: markdown posts, Zola, the Terminus theme with my look on top, GitHub Pages" width="100%"></picture></a>
</p>

## ✳︎ zola.toml

<p align="center">
  <picture><source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/zola-toml-m-dark.svg"><source media="(max-width: 600px)" srcset="assets/zola-toml-m-light.svg"><source media="(prefers-color-scheme: dark)" srcset="assets/zola-toml-dark.svg"><img src="assets/zola-toml-light.svg" alt="zola.toml: the theme, the colour schemes, search, feeds and fonts" width="100%"></picture>
</p>

<details>
<summary>✳︎ Stack</summary>

<br>

- [Zola](https://www.getzola.org) (0.22+) — static site generator, one binary, no runtime
- [Terminus](https://github.com/ebkalderon/terminus) theme, pulled in as a git submodule at `themes/terminus`
- A custom color scheme layered on top (see [Theming](#theming))
- Nix devshell for a reproducible environment

</details>

<details>
<summary>✳︎ Development</summary>

<br>

Clone with the theme submodule — without it Zola will refuse to build:

```bash
git clone --recurse-submodules <repo-url>
# or, if already cloned plain:
git submodule update --init
```

Enter the devshell and serve:

```bash
nix develop <flake>#zola   # provides zola
zola serve                 # live-reloads at http://127.0.0.1:1111
```

Production build:

```bash
zola build                 # output in public/, the deploy makes it smaller with assets/pack.py
```

</details>

<details>
<summary>✳︎ Theming</summary>

<br>

The design matches my [portfolio](https://hello.errornoslash.be) and [contact page](https://contact.errornoslash.be): Sometype Mono for text and code, Archivo for titles, square boxes with few lines, only a few round things (the theme button, read more and the footer bar), the same tile preloader (first visit in a browser only), rolling text on links and pills, squares that fill from the side the mouse comes in and, on desktop, a small dot for a cursor. All of it sits on top of Terminus, which stays untouched:

| File | What it does |
|---|---|
| `static/css/custom-palette.css` | the colours of the two schemes |
| `static/css/errornoslash.css` | fonts, header, boxes, posts, code, footer, notices, preloader and cursor |
| `static/fonts/` | Archivo and Sometype Mono (SIL Open Font License, see the `-OFL.txt` files) |
| `static/js/helpers.js`, `cursor.js`, `themeReveal.js`, `copy.js` | the same files as on my other sites |
| `static/js/firstPaint.js`, `pageCover.js`, `loading.js`, `preloader.js` | the saved theme and the tiles of the preloader, its time is in `firstPaint.js` |
| `static/js/pageFlip.js`, `pageTransition.js` | the squares between two pages |
| `static/images/blog-cover.png` | the share image (1200×630) |
| `static/js/textRoll.js`, `static/js/hoverFill.js` | the hover effects: rolling words, and a circle of colour that opens under the mouse |
| `static/js/lenis.min.js`, `static/js/smoothScroll.js` | smooth scrolling with a mouse |
| `static/js/fitHero.js`, `static/js/menuMorph.js`, `static/js/projectUrls.js` | the fitting first line, the menu that grows out of its button, long addresses that slide |
| `static/js/mailHint.js` | offers the mail page when no mail app opens |
| `templates/404.html`, `templates/mail.html` | page not found and no mail app |
| `templates/base.html` | the theme's base template plus the fonts, the effects and the notice without JavaScript |
| `templates/partials/footer.html` | the footer: the socials as square cells and the copyright bar (shadows the theme's) |
| `templates/page.html` | the theme's post page with a cleaner "more posts" (one card per post: newer, older, with the date) |
| `templates/macros/post.html` | the theme's post macros, "read more" without the arrow |

| Scheme | Background | Text | Accent |
|---|---|---|---|
| `errorno-dark` (default) | `#040507` | `#ececec` | `#ececec` |
| `errorno-light` | `#e4e4e4` | `#1a1a1a` | `#1a1a1a` |

The nav has a theme picker (kept in localStorage), its icon turns from a sun into a moon. Its scheme list is defined in `static/js/theme-switcher.js`, which **shadows the theme's copy** — Zola prefers same-path site files over theme files. If the submodule is updated (`git submodule update --remote themes/terminus`), diff the shadowed files (`static/js/theme-switcher.js` and everything in `templates/`) against upstream in case they changed.

To adjust colors, edit the variables in `static/css/custom-palette.css`; scheme names there must match the keys in `theme-switcher.js` and `color_scheme` in `zola.toml`.

</details>

<details>
<summary>✳︎ Writing a post</summary>

<br>

Drop a Markdown file in `content/blog/`:

```markdown
+++
title = "post title"
date = 2026-07-21
[taxonomies]
tags = ["nix", "zola"]
+++

Post body here.
```

The Dutch version is the same file with `.nl.md` at the end and the same slug, `my-post.md` and `my-post.nl.md`; it goes to `/nl/`. The words around the posts are in `zola.toml` (`[translations]` and `[languages.nl.translations]`).

Tags and categories are configured in `zola.toml` (`taxonomies`); a tag page is generated per term, with its own feed.

</details>

<details>
<summary>✳︎ Layout</summary>

<br>

```
├── content/          # posts and pages (blog/, archive/, projects/), the Dutch ones end in .nl.md
├── static/
│   ├── css/custom-palette.css   # the two color schemes
│   └── js/theme-switcher.js     # shadowed switcher (two schemes only)
├── syntaxes/         # monokai-classic syntax highlighting theme
├── themes/terminus/  # theme (git submodule — do not edit in place)
├── assets/           # this README's SVGs and build.py, its fonts in src/, and pack.py for the deploy (not published)
└── zola.toml         # site config
```

</details>

<details>
<summary>✳︎ How this README works</summary>

<br>

No widgets, no third-party cards. Like the [mc-site](https://github.com/ErrorNoSlash/mc-site) and [docs](https://github.com/ErrorNoSlash/docs) READMEs, the banner and the terminal are hand-written SVGs, animated with SMIL and a little CSS, in a dark and a light version that follow your system theme, and a narrow version for phones. The fonts of the previous design (Outfit and Space Mono) are embedded in each one, only the letters they need.

| piece | what moves |
| --- | --- |
| **banner** | the DS blocks pop in and flicker, the prompt types zola and git commands, the title glitches, the marquee scrolls over graph paper |
| **terminal** | types five commands and prints their output, then starts over |
| **the rest** | the motd, the cards, `how-it-works.md`, `zola.toml` and the buttons rise in once, the cursors blink |

They're generated by [`assets/build.py`](assets/build.py) (Python 3 and `fonttools`), the same file as in the docs repo: only its `SITE` block at the top is this README's. Change the words there and run `python3 assets/build.py`.

Fonts: [Outfit](https://github.com/Outfitio/Outfit-Fonts) and [Space Mono](https://github.com/googlefonts/spacemono), both SIL Open Font License 1.1 (licences in `assets/src/`).

</details>

---

<p align="center">
  <a href="https://contact.errornoslash.be"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/footer-copy-dark.svg"><img src="assets/footer-copy-light.svg" alt="©Dias Stas" height="44"></picture></a>
  <a href="https://hello.errornoslash.be"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/footer-website-dark.svg"><img src="assets/footer-website-light.svg" alt="website" height="44"></picture></a>
  <a href="https://blog.errornoslash.be"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/footer-blog-dark.svg"><img src="assets/footer-blog-light.svg" alt="blog" height="44"></picture></a>
  <a href="https://contact.errornoslash.be"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/footer-contact-dark.svg"><img src="assets/footer-contact-light.svg" alt="contact" height="44"></picture></a>
  <a href="https://gitlab.com/ErrorN0Slash"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/footer-gitlab-dark.svg"><img src="assets/footer-gitlab-light.svg" alt="gitlab" height="44"></picture></a>
  <a href="https://mastodon.social/@slashy" rel="me"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/footer-mastodon-dark.svg"><img src="assets/footer-mastodon-light.svg" alt="mastodon" height="44"></picture></a>
</p>

## Security

Every page only loads files of this site and only runs its own scripts (the policy in `templates/base.html`). So no `<script>` in a post: put it in `static/js/` and link it, like `projectUrls.js`. The build downloads one exact Zola and checks its fingerprint (`.github/workflows/blog.yml`).
