# Macterm website

The website has the landing page, the docs and the changelog, and it proxies the update feed. Bun builds it. Caddy serves it. A container image ships it to [macterm.thdxg.dev](https://macterm.thdxg.dev).

The docs pages are in this repository (`docs/*.md`). The icons and the schemas are in [macterm/macterm](https://github.com/macterm/macterm) (`assets/`). The build reads them from a checkout of that repository (`content.mjs`).

A feature and its docs are two pull requests: the feature in macterm/macterm, the docs here. File them together. The feature pull request names the docs pull request. Some unit tests of macterm/macterm read `docs/` here (see Docs checks).

## Structure

```
public/            Static files that Caddy serves
  index.html       Landing page (written by hand)
  site.js          Shared behavior (copy buttons, docs menu, demo clips)
  assets/          Copy of macterm/assets (icons, hero, schemas) and assets/demo ── copied, do not edit ──
  schemas/         The *.schema.json files of macterm/assets ── copied, do not edit ──
  docs/            One HTML file for each docs page ── generated, do not edit ──
  img/             The OG card and the favicons ── generated, do not edit ──
  tokens.css       Compiled design tokens ── generated, do not edit ──
  components/      The bundle.css of the design system ── copied, do not edit ──
assets/demo/       The demo clips and posters of the landing page (served as /assets/demo/…)
src/
  docs-template.html  The shell that holds each rendered docs page
design-system/     Vendored copy of the eyesclosed design system
macterm/           Checkout of macterm/macterm (`bun run fetch`), or MACTERM_DIR
content.mjs        Where docs/ and the checkout of macterm/macterm are
copy-assets.mjs    Copies macterm/assets and assets/demo → public/assets/, and the schemas → public/schemas/
build-images.mjs   Renders assets/ images → public/img/
build-docs.mjs     Renders docs/*.md → public/docs/<slug>.html, the
                   release notes → public/changelog.html, plus sitemap.xml
                   and robots.txt
releases.mjs       The stable releases on GitHub for the changelog; for an
                   image build it writes generated/releases.json on the host first
lastmod.mjs        The lastmod of each sitemap entry, from git; for an image
                   build it writes generated/lastmod.json on the host first
build-tokens.mjs   Compiles design-system/tokens.json → public/tokens.css and
                   copies bundle.css → public/components/bundle.css
check-seo.mjs      Fails the build when a fact that index.html states twice
                   disagrees with itself or with SITE_URL
check-feed.mjs     Fails the build when the Caddyfile and SITE_URL disagree with
                   the app's SUFeedURL and scripts/publish-appcast.sh
Caddyfile          How Caddy serves the site, in dev and in production
Containerfile      Bun builds the site, Caddy serves it
serve.sh           The image's start: feed-copy.sh, then Caddy
feed-copy.sh       Keeps the last good copy of the update feed
test/              The test of the update feed with a false upstream
```

Git ignores every generated file. `bun run build` writes them again.

## Develop

```sh
brew install caddy  # once
bun install
bun run fetch       # once: a sparse checkout of macterm/macterm in ./macterm
bun run dev         # builds, then serves on http://localhost:8765
```

`bun run dev` serves through the same `Caddyfile` as production. Do not use a plain static file server. Only the `Caddyfile` resolves the extensionless `/docs/<slug>` URLs that the sidebar links to. `PORT` sets another port.

To use another checkout of macterm/macterm for the assets, set `MACTERM_DIR`: `MACTERM_DIR=~/dev/macterm bun run dev`. To update `./macterm`, run `git -C macterm pull`.

### Docs pages

Each file in `docs/` is one page. The number prefix sets the order. Each file starts with a front-matter comment:

```
<!-- page:
slug: install            → public/docs/install.html, served at /docs/install
title: Installation      <title> and the page's <h1>
nav: Installation        sidebar link label
group: Getting started   sidebar group heading (grouped in first-seen order)
description: ...         <meta name="description">
-->
```

Add `title="path"` after the language of a fenced code block to get a caption with a file name. A blockquote becomes a Note.

When you remove or rename a page, add a `redir` line for its old URL in the `Caddyfile`.

### Design

The site uses the **eyesclosed** design system and has no stylesheet of its own. Pages use the `ec-*` classes of the system. `design-system/` is a vendored copy. Never edit it here: change the system, copy `tokens.json` and `components/bundle.css` back, and build again. Do not add a color, a size or a component that the system does not have.

### Landing page

The landing page plays one clip for each feature from `assets/demo/` in this repository. `scripts/record-demos/record-demos.sh` in macterm/macterm records the clips and encodes them for the web (see its AGENTS.md). Its `web` step writes into a checkout of this repository. The comments in `site.js` explain the playback.

The clips in `assets/demo/whats-new/` are copies of the clips of the What's New page of the app (`Macterm/WhatsNew/clips/` in macterm/macterm). Do not edit or record them here. Each clip there has a section on the landing page. When a clip is added there, add its clip, its poster and a section here. When a clip changes there, copy it here too, and make its poster again from the frame at 0.2 s. The commands use a full checkout of macterm/macterm next to this repository, because the checkout of `bun run fetch` does not have the clips:

```sh
cp ../macterm/Macterm/WhatsNew/clips/*.mp4 assets/demo/whats-new/
for clip in assets/demo/whats-new/*.mp4; do
  ffmpeg -loglevel error -y -ss 0.2 -i "$clip" -frames:v 1 /tmp/poster.png
  cwebp -quiet -q 78 /tmp/poster.png -o "${clip%.mp4}.webp"
done
```

To add a feature, add a `section` to the `ec-mosaic` list in `index.html`. Its place in the list sets the width of its clip, in a pattern of five: one across, wide and narrow, narrow and wide. A narrow clip loses more than a third of its width, so give that place to a clip whose action stays in one part of the picture, and name that part with `--ec-focus` (`left`, `50% 30%`; the default is the center).

The text of a feature names the action, never the keys. A user can change every keybind.

`index.html` has no build step, so its canonical URL, OG URLs and JSON-LD are written in the file. They must match `SITE_URL` in `build-docs.mjs`. `check-seo.mjs` checks this.

### Docs checks

A pull request in macterm/macterm that changes `assets/` runs this build too (its `Docs / Site Build` check), against `main` of this repository.

Three test suites of the app read these pages: `DocsLinkTests` (the Settings help buttons find their headings), `TextFileDefaultsTests` (the table of file types) and `CustomPaletteFileTests` (every example palette file reads). They read `docs/` of a checkout of this repository: `MACTERM_WEBSITE_DIR`, else `./website` in the app checkout. Keep these headings, the table and the captioned `yaml` blocks in step with the app. Name the app change in the pull request. A pull request here that changes `docs/` runs `.github/workflows/docs-tests.yml`, which runs these suites from macterm/macterm. It uses the app branch with the same name as the docs branch, else `main`. Use the same branch name in both repositories.

### Update feed

The site also serves the Sparkle feed: `/appcast.xml` and `/notes/<tag>.html`. The image does not contain them. The `Caddyfile` proxies them from the `main` branch of macterm/appcast, and its comments explain the rules for that block.

If GitHub answers a server error or a 429, breaks the connection, or does not start an answer in 5 s, Caddy tries two more times. If those fail too, `/appcast.xml` is the last good copy, which `feed-copy.sh` keeps in the container for about 30 minutes after the last good answer. The notes pages have no copy. `test/feed-fallback.sh` tests this with podman against a false upstream (`FEED_UPSTREAM`), and sends nothing to GitHub. The Build workflow runs it on the image.

> The origin is a contract with the app. `SUFeedURL` in `Macterm/Info.plist`, `SITE_URL` in `scripts/publish-appcast.sh` and `SITE_URL` in `build-docs.mjs` must all name this site. An installed app asks the URL that it was built with, forever. `UpdaterChannelTests` in macterm/macterm and `check-feed.mjs` here check them.

## Container image

`.github/workflows/build.yml` builds the image with podman for `linux/arm64` and publishes it to `ghcr.io/macterm/website`. It runs on each push to `main`, and on a `repository_dispatch` (`macterm-content`) that macterm/macterm sends when its `assets/` change on `main`, or when a person publishes, edits or deletes a release. A pull request builds the image but does not push it. Flux deploys the timestamp tag. The workflow explains the tag format.

To build the image on your Mac, use podman, not `docker build`. The context is this repository with the checkout in `./macterm` (`bun run fetch`). Docker does not read `.containerignore`, so it would send both `.git` folders and `node_modules`.

```sh
bun run podman:build
bun run podman:run     # serves on http://localhost:3000
```

The image accepts `PORT` (default `3000`) and `SITE_ROOT` (default `/srv`). `GET /healthz` is the liveness endpoint.
