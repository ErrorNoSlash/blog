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
- My own templates and stylesheet on top (see [Theming](#theming))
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
zola build                 # output in public/
```

</details>

<details>
<summary>✳︎ Theming</summary>

<br>

The design matches my [portfolio](https://hello.errornoslash.be) and [contact page](https://contact.errornoslash.be): Archivo and Sometype Mono, a thin frame around the site, square blocks, the tile preloader, the pixel page transition, the same cursor and button hovers. Terminus is still the base theme, but every page has its own template here, and the site only loads its own stylesheet.

| File | What it does |
|---|---|
| `static/css/blog.css` | everything you see: colours, nav, lists, posts, code, footer |
| `static/fonts/` | Archivo and Sometype Mono (SIL Open Font License, see the `-OFL.txt` files) |
| `static/js/` | the scripts shared with the portfolio, and `codeCopy.js` for the copy buttons |
| `templates/base.html` | the head, the icons and the frame |
| `templates/index.html` | the front page: pixel title, intro, led ticker and the latest posts |
| `templates/section.html`, `archive.html`, `projects.html`, `taxonomy_*.html` | the list pages |
| `templates/page.html` | a post, with its details and contents next to it |
| `templates/partials/`, `templates/macros/post.html` | nav, phone menu, footer, page numbers and a post in a list |

Dark is the default. The toggle in the nav switches to light and is remembered in localStorage.

| Theme | Background | Second tone | Text |
|---|---|---|---|
| dark (default) | `#040507` | `#1c1c1c` | `#ececec` |
| light | `#fafafa` | `#d6d6d6` | `#0c0d0f` |

To adjust colours, edit the variables at the top of `static/css/blog.css`. The word on the front page and the text of the led ticker are `word` and `ticker` in `content/_index.md`, the projects are a list in `content/projects/_index.md`.

The effects are plain JavaScript versions of components by Originkit. The letters of the signature are from Mrs Saint Delafield (Sudtipos, SIL OFL 1.1), based on Signature from Componentry by Harsh Jadhav (MIT). Icons are from Phosphor (MIT) and Font Awesome Free (the feed, CC BY 4.0).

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

Tags and categories are configured in `zola.toml` (`taxonomies`); a tag page is generated per term, with its own feed.

</details>

<details>
<summary>✳︎ Layout</summary>

<br>

```
├── content/          # posts and pages (blog/, archive/, projects/)
├── static/
│   ├── css/blog.css  # the stylesheet
│   ├── fonts/        # Archivo and Sometype Mono
│   └── js/           # the scripts
├── templates/        # the pages, on top of the theme
├── syntaxes/         # monokai-classic syntax highlighting theme
├── themes/terminus/  # theme (git submodule — do not edit in place)
├── assets/           # this README's SVGs and build.py, its fonts in src/ (not published by Zola)
└── zola.toml         # site config
```

</details>

<details>
<summary>✳︎ How this README works</summary>

<br>

No widgets, no third-party cards. Like the [mc-site](https://github.com/ErrorNoSlash/mc-site) and [docs](https://github.com/ErrorNoSlash/docs) READMEs, the banner and the terminal are hand-written SVGs, animated with SMIL and a little CSS, in a dark and a light version that follow your system theme, and a narrow version for phones. The site's fonts (Outfit and Space Mono) are embedded in each one, only the letters they need.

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
