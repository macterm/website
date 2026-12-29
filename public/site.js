// Shared behavior for the Macterm marketing site + docs.
// Every feature is opt-in by DOM presence, so one script drives both pages.
//
// There is no sticky nav or reveal-on-scroll. The hero's settle-in
// (ec-reveal) is CSS that runs on load. Reveal-on-scroll is worth not bringing back — it starts content at
// opacity 0, so a JS failure leaves the page blank rather than merely
// unanimated.

// --- Copy-to-clipboard for CodeBlocks. ---
// An .ec-copy button copies the <code> inside its enclosing [data-block],
// minus any `$ ` prompts, then says so: for 1.5s it carries data-copied, which
// swaps its glyph for a check (CodeBlock), and its label reads "Copied".
(function copyButtons() {
  const buttons = document.querySelectorAll("[data-block] .ec-copy");
  if (!buttons.length) return;
  buttons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const code = btn.closest("[data-block]").querySelector("code");
      if (!code) return;
      const text = code.innerText.replace(/^\$ /gm, "").trim();
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const range = document.createRange();
        range.selectNodeContents(code);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        document.execCommand("copy");
        sel.removeAllRanges();
      }
      btn.setAttribute("aria-label", "Copied");
      btn.dataset.copied = "";
      clearTimeout(btn._t);
      btn._t = setTimeout(() => {
        btn.setAttribute("aria-label", "Copy");
        delete btn.dataset.copied;
      }, 1500);
    });
  });
})();

// --- Docs menu: on phones the index folds behind the bar's menu button.
// The index hides only while it carries data-menu="closed", which this sets,
// so without JavaScript the page links simply stay in view. Above 960px the
// bar is hidden and the attribute has no effect.
(function docsMenu() {
  document.querySelectorAll(".ec-menu-btn").forEach((btn) => {
    const nav = document.getElementById(btn.getAttribute("aria-controls"));
    if (!nav) return;
    nav.dataset.menu = "closed";
    const setOpen = (open) => {
      nav.dataset.menu = open ? "open" : "closed";
      btn.setAttribute("aria-expanded", String(open));
    };
    btn.addEventListener("click", () => setOpen(nav.dataset.menu === "closed"));
    // A link to a place on this page (the changelog's releases) loads no new
    // page, so the menu would stay open over the place it went to.
    nav.addEventListener("click", (e) => {
      const link = e.target.closest("a[href^='#']");
      if (link) setOpen(false);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.dataset.menu === "open") {
        e.preventDefault();
        setOpen(false);
        btn.focus();
      }
    });
  });
})();

// --- Docs fades: mark where the reader is on the page and in the index. ---
// The window scrolls natively. DocsLayout shows the top band once the page
// leaves the top (data-scrolled on <html>) and hides the bottom band at the
// end (data-end). On desktops the index's links scroll by themselves when
// they do not fit between its brand and its foot, and fade at their own edges
// from the same three marks on them (data-overflow when they can scroll at
// all). On phones the whole menu scrolls instead, the links have no room to
// scroll, and they never fade.
(function docsFades() {
  if (!document.querySelector(".ec-docs")) return;
  const root = document.documentElement;
  const edge = () => {
    root.toggleAttribute("data-scrolled", window.scrollY > 1);
    root.toggleAttribute("data-end", window.scrollY >= root.scrollHeight - window.innerHeight - 1);
  };
  window.addEventListener("scroll", edge, { passive: true });
  window.addEventListener("resize", edge, { passive: true });
  edge();

  const links = document.querySelector(".ec-docs-nav");
  if (!links) return;
  const linksEdge = () => {
    const room = links.scrollHeight - links.clientHeight;
    links.toggleAttribute("data-overflow", room > 1);
    links.toggleAttribute("data-scrolled", links.scrollTop > 1);
    links.toggleAttribute("data-end", links.scrollTop >= room - 1);
  };
  links.addEventListener("scroll", linksEdge, { passive: true });
  window.addEventListener("resize", linksEdge, { passive: true });
  document.addEventListener("toggle", () => {
    edge();
    linksEdge();
  }, true);
  linksEdge();
})();

// --- Changelog index: mark the release that the reader is in. ---
// A docs page marks its own link in the build. The changelog's index links to
// places on one page, so the place changes as the reader scrolls. The current
// release is the last one whose heading is at or above the line where a jump
// puts a heading (the page's scroll-padding-top). At the end of the page the
// last releases cannot reach that line, so a release that the reader jumped
// to (the hash) wins while its heading is on screen. The mark is
// aria-current="page", the one state that the design system draws.
(function changelogIndex() {
  const links = [...document.querySelectorAll(".ec-docs-nav a[href^='#']")];
  const heads = links.map((a) => document.getElementById(a.hash.slice(1)));
  if (!links.length || heads.includes(null)) return;
  const root = document.documentElement;
  const side = document.querySelector(".ec-docs-side");
  const nav = document.querySelector(".ec-docs-nav");
  let current = -1;
  let frame = 0;

  const isVisible = (el) => el.getClientRects().length > 0 && !el.closest("details:not([open])");

  // Open every enclosing <details> so a heading or sidebar link inside a
  // collapsed month group becomes visible before scrolling to it.
  const openDetailsFor = (el) => {
    let opened = false;
    let node = el && el.parentElement;
    while (node) {
      if (node.tagName === "DETAILS" && !node.open) {
        node.open = true;
        opened = true;
      }
      node = node.parentElement;
    }
    return opened;
  };

  const pick = () => {
    const line = (parseFloat(getComputedStyle(root).scrollPaddingTop) || 0) + 8;
    let i = 0;
    for (let j = 0; j < heads.length; j++) {
      if (!isVisible(heads[j])) continue;
      if (heads[j].getBoundingClientRect().top <= line) i = j;
      else break;
    }
    if (window.scrollY >= root.scrollHeight - window.innerHeight - 1) {
      const target = heads.findIndex((h) => "#" + h.id === location.hash && isVisible(h));
      const top = target < 0 ? -1 : heads[target].getBoundingClientRect().top;
      if (top >= 0 && top < window.innerHeight) i = target;
    }
    return i;
  };

  // Keep the marked link in the index's own view. The index scrolls by
  // itself (it is fixed), so its scrollTop moves, never the window's: the
  // links on desktops, the whole menu on phones. A closed phone menu or a
  // collapsed month group has no boxes. (offsetParent cannot tell: a fixed
  // element has none.) The margin clears the links' 64px fade.
  const reveal = (link) => {
    if (!side || !side.getClientRects().length || !isVisible(link)) return;
    const scroller = nav && nav.scrollHeight > nav.clientHeight + 1 ? nav : side;
    const box = scroller.getBoundingClientRect();
    const r = link.getBoundingClientRect();
    const margin = 72;
    if (r.top < box.top + margin) scroller.scrollTop -= box.top + margin - r.top;
    else if (r.bottom > box.bottom - margin) scroller.scrollTop += r.bottom - (box.bottom - margin);
  };

  // A click glides to its release (Reduce Motion jumps). While the glide is
  // on its way, the clicked release stays marked, so the index does not walk
  // through every release in between and scroll under the pointer.
  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  let gliding = -1;
  let glideEnd = 0;
  const land = () => {
    clearTimeout(glideEnd);
    gliding = -1;
    schedule();
  };
  links.forEach((link, i) => {
    link.addEventListener("click", (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      history.pushState(null, "", link.hash);
      openDetailsFor(heads[i]);
      gliding = still.matches ? -1 : i;
      heads[i].scrollIntoView({ behavior: still.matches ? "auto" : "smooth", block: "start" });
      clearTimeout(glideEnd);
      glideEnd = setTimeout(land, 1500); // for a browser without scrollend
      schedule();
    });
  });
  window.addEventListener("scrollend", land);

  const revealHash = () => {
    if (!location.hash || location.hash.length < 2) return;
    let id;
    try {
      id = decodeURIComponent(location.hash.slice(1));
    } catch {
      id = location.hash.slice(1);
    }
    const target = document.getElementById(id);
    if (!target) return;
    const opened = openDetailsFor(target);
    const idx = heads.findIndex((h) => h.id === id || id.startsWith(h.id + "-"));
    if (idx >= 0) openDetailsFor(links[idx]);
    if (opened) {
      target.scrollIntoView({ behavior: "auto", block: "start" });
    }
  };

  const mark = () => {
    frame = 0;
    const i = gliding >= 0 ? gliding : pick();
    if (i === current) return;
    if (current >= 0) links[current].removeAttribute("aria-current");
    links[i].setAttribute("aria-current", "page");
    current = i;
    reveal(links[i]);
  };
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(mark);
  };
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule, { passive: true });
  window.addEventListener("hashchange", () => {
    revealHash();
    schedule();
  });
  document.addEventListener("toggle", schedule, true);
  revealHash();
  mark();
})();

// --- Docs table of contents: highlight the active heading on scroll. ---
// Mirrors changelogIndex's scroll-padding-top threshold pattern, marking the
// active heading with aria-current="location" in both the desktop right rail
// (.ec-docs-toc) and inline disclosure (.ec-docs-toc-inline).
(function docsToc() {
  const aside = document.querySelector(".ec-docs-toc");
  if (!aside) return;
  const links = [...aside.querySelectorAll("a[href^='#']")];
  const heads = links.map((a) => document.getElementById(a.hash.slice(1)));
  if (!links.length || heads.includes(null)) return;

  const inline = document.querySelector(".ec-docs-toc-inline");
  const inlineLinks = inline ? [...inline.querySelectorAll("a[href^='#']")] : [];
  const root = document.documentElement;
  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  let current = -1;
  let frame = 0;

  const pick = () => {
    const line = (parseFloat(getComputedStyle(root).scrollPaddingTop) || 0) + 8;
    let i = 0;
    for (let j = 0; j < heads.length && heads[j].getBoundingClientRect().top <= line; j++) i = j;
    if (window.scrollY >= root.scrollHeight - window.innerHeight - 1) {
      const target = heads.findIndex((h) => "#" + h.id === location.hash);
      const top = target < 0 ? -1 : heads[target].getBoundingClientRect().top;
      if (top >= 0 && top < window.innerHeight) i = target;
    }
    return i;
  };

  const reveal = (link) => {
    if (!aside.getClientRects().length) return;
    const box = aside.getBoundingClientRect();
    const r = link.getBoundingClientRect();
    const margin = 24;
    if (r.top < box.top + margin) aside.scrollTop -= box.top + margin - r.top;
    else if (r.bottom > box.bottom - margin) aside.scrollTop += r.bottom - (box.bottom - margin);
  };

  let gliding = -1;
  let glideEnd = 0;
  const land = () => {
    clearTimeout(glideEnd);
    gliding = -1;
    schedule();
  };

  const bindLinks = (list, closeDetails) => {
    list.forEach((link, i) => {
      link.addEventListener("click", (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        history.pushState(null, "", link.hash);
        if (closeDetails && inline) inline.open = false;
        gliding = still.matches ? -1 : i;
        heads[i].scrollIntoView({ behavior: still.matches ? "auto" : "smooth", block: "start" });
        clearTimeout(glideEnd);
        glideEnd = setTimeout(land, 1500);
        schedule();
      });
    });
  };
  bindLinks(links, false);
  bindLinks(inlineLinks, true);
  window.addEventListener("scrollend", land);

  const mark = () => {
    frame = 0;
    const i = gliding >= 0 ? gliding : pick();
    if (i === current) return;
    if (current >= 0) {
      links[current].removeAttribute("aria-current");
      if (inlineLinks[current]) inlineLinks[current].removeAttribute("aria-current");
    }
    links[i].setAttribute("aria-current", "location");
    if (inlineLinks[i]) inlineLinks[i].setAttribute("aria-current", "location");
    current = i;
    reveal(links[i]);
  };
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(mark);
  };
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule, { passive: true });
  window.addEventListener("hashchange", schedule);
  mark();
})();

// --- Landing clips (Mosaic). ---
//
// The clips are illustrations, not media: no controls, nothing to click. The
// markup ships with a poster frame and preload="none", so a feature is
// complete, indexable and free before this runs; without JS, or when a
// browser refuses autoplay (Low Power Mode, Reduce Motion), the poster stays.
//
// A clip plays only while a reader can see it. Many looping videos decoding at
// once on a laptop is a fan the page has no business spinning up. `muted` and
// `playsinline` in the markup are what make autoplay permissible at all —
// Safari and Chrome both refuse a play() that would make noise. A refused
// play() is ignored: a pause() during a fast scroll rejects the pending play()
// too, so a rejection says nothing about whether autoplay works.
(function mosaic() {
  const clips = [...document.querySelectorAll(".ec-mosaic [data-demo]")];
  if (!clips.length || !("IntersectionObserver" in window)) return;
  // Reduce Motion means "do not move on your own", so the poster stays.
  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  const shown = new Set();
  const sync = () => {
    clips.forEach((v) => {
      const play = shown.has(v) && !still.matches && document.visibilityState === "visible";
      if (play && v.paused) {
        v.preload = "auto";
        const started = v.play();
        if (started && started.catch) started.catch(() => {});
      } else if (!play && !v.paused) v.pause();
    });
  };
  const watch = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => (e.isIntersecting ? shown.add(e.target) : shown.delete(e.target)));
      sync();
    },
    { threshold: 0.35 },
  );
  clips.forEach((v) => watch.observe(v));
  still.addEventListener("change", sync);
  // A tab opened in the background rejects every play(); start the visible
  // clips when the visitor comes to it.
  document.addEventListener("visibilitychange", sync);
})();

// --- Live GitHub stats: fill star + download counts, reveal their containers,
//     and point Download buttons at the latest .dmg.
//
// Straight to api.github.com from the browser, unauthenticated — the site is
// static files with no server to proxy through and no token to hide. The
// unauthenticated budget is 60 requests/hour per *visitor* IP, and the site
// spends at most three of them (one per figure below), so the ceiling that
// matters is a single reader browsing the docs. Two things keep that in
// bounds: every figure is fetched only when the page actually displays it —
// each block below is guarded on its own markup being present, and today only
// the star count is rendered, so a cold page spends one request — and each is
// cached in localStorage for an hour, so a reader clicking between pages pays
// once. Anything that fails — offline, rate limited, storage blocked — leaves
// the stat hidden and the button on its static /releases/latest href, which is
// how this already degrades. The download-total and latest-.dmg blocks are
// kept wired for whenever a Download button comes back. ---
(function loadStats() {
  const starWraps = document.querySelectorAll("[data-stat-stars]");
  const dlWraps = document.querySelectorAll("[data-stat-downloads]");
  const dlBtns = document.querySelectorAll("[data-download-latest]");
  if (!starWraps.length && !dlWraps.length && !dlBtns.length) return;

  const REPO = "macterm/macterm";
  const API = "https://api.github.com";
  const CACHE_PREFIX = "macterm:gh:";
  const CACHE_TTL_MS = 60 * 60 * 1000;

  const compact = new Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: 1,
  });
  // Reveal a stat's own wrapper and any [data-stats-line] container holding it.
  const reveal = (el) => {
    el.hidden = false;
    const line = el.closest("[data-stats-line]");
    if (line) line.hidden = false;
  };

  // Cached per figure, not as one record: a docs page only ever resolves
  // `latest`, and must not stamp a fresh timestamp on figures it never asked
  // for. `undefined` means "not cached" — a 0 star count still caches.
  const cached = (key, load) => {
    const at = CACHE_PREFIX + key;
    try {
      const hit = JSON.parse(localStorage.getItem(at));
      if (hit && Date.now() - hit.at < CACHE_TTL_MS) return Promise.resolve(hit.v);
    } catch {}
    return load().then((v) => {
      if (v === undefined) return v;
      try {
        localStorage.setItem(at, JSON.stringify({ at: Date.now(), v }));
      } catch {}
      return v;
    });
  };

  const getJSON = async (path) => {
    const r = await fetch(API + path, {
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!r.ok) throw new Error(`GitHub ${r.status} for ${path}`);
    return r.json();
  };

  // Total downloads is the one figure with no single-request form — it sums
  // every asset of every release. Capped so a paging bug can't run away.
  const totalDownloads = async () => {
    let total = 0;
    for (let page = 1; page <= 10; page++) {
      const rels = await getJSON(`/repos/${REPO}/releases?per_page=100&page=${page}`);
      if (!Array.isArray(rels) || rels.length === 0) break;
      for (const rel of rels) {
        for (const asset of rel?.assets ?? []) total += asset.download_count || 0;
      }
      if (rels.length < 100) break;
    }
    return total;
  };

  const fill = (wraps, selector, value) => {
    if (typeof value !== "number" || value <= 0) return;
    const text = compact.format(value);
    wraps.forEach((wrap) => {
      (wrap.querySelector(selector) || wrap).textContent = text;
      reveal(wrap);
    });
  };

  const swallow = (p) => p.catch(() => undefined);

  if (starWraps.length) {
    swallow(
      cached("stars", async () => (await getJSON(`/repos/${REPO}`)).stargazers_count)
    ).then((stars) => fill(starWraps, "[data-stat-stars-num]", stars));
  }

  if (dlWraps.length) {
    swallow(cached("downloads", totalDownloads)).then((downloads) =>
      fill(dlWraps, "[data-stat-downloads-num]", downloads)
    );
  }

  if (dlBtns.length) {
    // /releases/latest is already "newest non-draft, non-prerelease", so the
    // whole release list never has to be paged for this.
    swallow(
      cached("latestDmg", async () => {
        const rel = await getJSON(`/repos/${REPO}/releases/latest`);
        const dmg = rel?.assets?.find((a) => a.name?.endsWith(".dmg"));
        return dmg ? { name: dmg.name, url: dmg.browser_download_url } : null;
      })
    ).then((latestDmg) => {
      if (!latestDmg) return;
      dlBtns.forEach((btn) => {
        btn.href = latestDmg.url;
        btn.setAttribute("download", latestDmg.name);
      });
    });
  }
})();
