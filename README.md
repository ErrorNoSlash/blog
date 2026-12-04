<p align="center">
  <img src="assets/banner.svg" alt="DS-blog — documenting the projects i make" width="100%">
</p>

# DS-blog

My personal blog, live at **[blog.errornoslash.be](https://blog.errornoslash.be)**. I made this to document the projects I make. The look matches my [portfolio](https://errornoslash.be): near-black, grey, monospace — nothing else.

## Stack

- [Zola](https://www.getzola.org) (0.22+) — static site generator, one binary, no runtime
- [Terminus](https://github.com/ebkalderon/terminus) theme, pulled in as a git submodule at `themes/terminus`
- A custom color scheme layered on top (see [Theming](#theming))
- Nix devshell for a reproducible environment

## Development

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

## Theming

The design matches my [portfolio](https://hello.errornoslash.be) and [contact page](https://contact.errornoslash.be): Space Mono for text and code, Outfit for titles, square cells with thin lines like the contact page, only a few round things (the theme button, read more and the footer bar), the same preloader (first visit in a browser only) and, on desktop, a small square cursor. All of it sits on top of Terminus, which stays untouched:

| File | What it does |
|---|---|
| `static/css/custom-palette.css` | the colours of the two schemes |
| `static/css/errornoslash.css` | fonts, header, boxes, posts, code, footer, preloader and cursor |
| `static/fonts/` | Outfit and Space Mono (SIL Open Font License, see the `-OFL.txt` files) |
| `static/js/preloader.js`, `static/js/cursor.js` | the preloader (a copy of the portfolio's) and the small square cursor |
| `templates/base.html` | the theme's base template plus the fonts, the preloader and the cursor |
| `templates/partials/footer.html` | the footer: the socials as square cells and the copyright bar (shadows the theme's) |
| `templates/page.html` | the theme's post page with a cleaner "more posts" (one card per post: newer, older, with the date) |
| `templates/macros/post.html` | the theme's post macros, "read more" without the arrow |

| Scheme | Background | Text | Accent |
|---|---|---|---|
| `errorno-dark` (default) | `#040507` | `#ececec` | `#ececec` |
| `errorno-light` | `#e4e4e4` | `#1a1a1a` | `#1a1a1a` |

The nav has a scheme picker (persisted in localStorage). Its scheme list is defined in `static/js/theme-switcher.js`, which **shadows the theme's copy** — Zola prefers same-path site files over theme files. If the submodule is updated (`git submodule update --remote themes/terminus`), diff the shadowed files (`static/js/theme-switcher.js` and everything in `templates/`) against upstream in case they changed.

To adjust colors, edit the variables in `static/css/custom-palette.css`; scheme names there must match the keys in `theme-switcher.js` and `color_scheme` in `zola.toml`.

## Writing a post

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

## Layout

```
├── content/          # posts and pages (blog/, archive/, projects/)
├── static/
│   ├── css/custom-palette.css   # the two color schemes
│   └── js/theme-switcher.js     # shadowed switcher (two schemes only)
├── syntaxes/         # monokai-classic syntax highlighting theme
├── themes/terminus/  # theme (git submodule — do not edit in place)
├── assets/           # banner and repo assets (not published by Zola)
└── zola.toml         # site config
```
