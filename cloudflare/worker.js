// Cloudflare Worker that serves the built site (public/) the way the
// Caddyfile does, for running the site without the homelab cluster.
// Keep the two in step: the redirects, the update-feed proxy and the
// Cache-Control rules here mirror the Caddyfile.
//
// The extensionless docs URLs and the .html / index.html redirects need no
// code: Workers static assets' default html_handling (auto-trailing-slash)
// does exactly what Caddy's try_files + redirects do.

const REDIRECTS = {
  "/docs/ghostty": "/docs/",
  "/docs/tmux": "/docs/",
  "/docs/custom-palettes": "/docs/extensions",
  "/docs/project-memory": "/docs/project-insights",
  "/docs/markdown-preview": "/docs/markdown-pane",
};

// raw.githubusercontent / Fastly bookkeeping the Caddyfile strips.
const DROP_UPSTREAM = [
  "expires",
  "source-age",
  "via",
  "x-cache",
  "x-cache-hits",
  "x-fastly-request-id",
  "x-served-by",
  "x-timer",
  "x-github-request-id",
  "x-github-edge-region",
];

// The repository/branch that scripts/publish-appcast.sh in macterm/macterm
// writes (FEED_REPOSITORY/FEED_BRANCH). check-feed.mjs fails the build when
// this line disagrees with the publisher, as the Caddyfile's rewrite does.
const FEED_SOURCE = "macterm/appcast/main";

async function feed(request, url) {
  const upstream = new URL(
    `https://raw.githubusercontent.com/${FEED_SOURCE}${url.pathname}${url.search}`,
  );
  const headers = new Headers();
  for (const h of ["if-none-match", "if-modified-since", "range"]) {
    const v = request.headers.get(h);
    if (v) headers.set(h, v);
  }
  // The Caddyfile's retries: a server error, a 429 or a failed fetch is
  // tried two more times, 500 ms apart. The Caddyfile's 5 s limit for an
  // answer to start is not here. The worker keeps no last good copy (the
  // Caddyfile's feed_copy): it is the fallback deploy, and a copy needs a
  // store that it does not have.
  let res;
  for (let attempt = 0; ; attempt++) {
    try {
      res = await fetch(upstream, { method: request.method, headers });
      if ((res.status < 500 && res.status !== 429) || attempt === 2) break;
      await res.body?.cancel();
    } catch (error) {
      if (attempt === 2) throw error;
    }
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  const out = new Response(res.body, res);
  for (const h of DROP_UPSTREAM) out.headers.delete(h);
  // raw.githubusercontent serves everything as text/plain + nosniff, which
  // Sparkle would show as HTML source. Reassert the real types.
  out.headers.set(
    "Content-Type",
    url.pathname === "/appcast.xml"
      ? "application/xml; charset=utf-8"
      : "text/html; charset=utf-8",
  );
  out.headers.set("X-Content-Type-Options", "nosniff");
  out.headers.set("Cache-Control", "public, max-age=900");
  return out;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;

    if (path === "/healthz") return new Response("ok");
    if (path === "/appcast.xml" || path.startsWith("/notes/")) {
      return feed(request, url);
    }
    const to = REDIRECTS[path];
    if (to) return Response.redirect(new URL(to, url).toString(), 301);

    const res = await env.ASSETS.fetch(request);
    const out = new Response(res.body, res);
    const media = path.startsWith("/assets/") || path.startsWith("/img/");
    out.headers.set(
      "Cache-Control",
      res.ok && media ? "public, max-age=86400" : "public, max-age=0, must-revalidate",
    );
    out.headers.set("X-Content-Type-Options", "nosniff");
    return out;
  },
};
