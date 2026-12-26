#!/usr/bin/env bash
# Tests the retries and the last good copy of the update feed (the Caddyfile's
# @updates block and feed-copy.sh) against a false upstream
# (test/fake-feed-upstream.py). It sends nothing to GitHub or to the live site.
#
#     test/feed-fallback.sh                  # the Caddyfile of this tree
#     IMAGE=localhost/macterm-website test/feed-fallback.sh   # a built image
#
# Needs podman and curl. With no IMAGE, it runs this tree's Caddyfile and
# scripts in the Caddy base image of the Containerfile, as the user of the
# image, with an empty site.
set -euo pipefail
cd "$(dirname "$0")/.."

IMAGE="${IMAGE:-}"
SITE_PORT="${SITE_PORT:-3099}"
UP_PORT="${UP_PORT:-8099}"
POD="feed-test-$$"
UP="feed-upstream-$$"
SITE="feed-site-$$"
TMP="$(mktemp -d)"

cleanup() {
	podman pod rm -f -t 0 "$POD" >/dev/null 2>&1 || true
	rm -rf "$TMP"
}
trap cleanup EXIT

failures=0
check() {
	local what="$1"
	shift
	if "$@"; then
		echo "ok   $what"
	else
		echo "FAIL $what"
		failures=$((failures + 1))
	fi
}
wait_for() {
	local i
	for i in $(seq 1 100); do
		"$@" && return 0
		sleep 0.1
	done
	return 1
}

up() { curl -fsS -X POST "http://127.0.0.1:$UP_PORT$1" >/dev/null; }
count() { curl -fsS "http://127.0.0.1:$UP_PORT/_count"; }
# Fetches a path of the site into $TMP/body and $TMP/head, and prints the status.
get() { curl -sS -o "$TMP/body" -D "$TMP/head" -w '%{http_code}' "http://127.0.0.1:$SITE_PORT$1"; }
header_is() { grep -qi "^$1: $2"$'\r'"\?$" "$TMP/head"; }
no_header() { ! grep -qi "^$1:" "$TMP/head"; }
body_has() { grep -q "$1" "$TMP/body"; }
has_copy() { podman exec "$SITE" test -f /tmp/feed/appcast.xml; }
no_copy() { ! has_copy; }
copy_has() { podman exec "$SITE" grep -q "$1" /tmp/feed/appcast.xml; }
site_up() { curl -fsS "http://127.0.0.1:$SITE_PORT/healthz" >/dev/null 2>&1; }
upstream_up() { curl -fsS "http://127.0.0.1:$UP_PORT/_count" >/dev/null 2>&1; }

# One pod: the two containers share localhost, so no container DNS is needed.
podman pod create --name "$POD" -p "127.0.0.1:$SITE_PORT:3000" -p "127.0.0.1:$UP_PORT:8080" >/dev/null
podman create --name "$UP" --pod "$POD" \
	docker.io/library/python:3-alpine python /fake.py >/dev/null
podman cp test/fake-feed-upstream.py "$UP:/fake.py"
podman start "$UP" >/dev/null

env=(-e FEED_UPSTREAM=http://127.0.0.1:8080 -e FEED_COPY_INTERVAL=1)
if [ -n "$IMAGE" ]; then
	podman create --name "$SITE" --pod "$POD" "${env[@]}" "$IMAGE" >/dev/null
else
	podman create --name "$SITE" --pod "$POD" "${env[@]}" \
		--user 1000:1000 -e PORT=3000 -e SITE_ROOT=/srv \
		docker.io/library/caddy:2-alpine /usr/local/bin/serve >/dev/null
	podman cp Caddyfile "$SITE:/etc/caddy/Caddyfile"
	podman cp feed-copy.sh "$SITE:/usr/local/bin/feed-copy"
	podman cp serve.sh "$SITE:/usr/local/bin/serve"
	echo "not found" >"$TMP/404.html"
	podman cp "$TMP/404.html" "$SITE:/srv/404.html"
fi
podman start "$SITE" >/dev/null
if ! wait_for upstream_up || ! wait_for site_up; then
	echo "feed-fallback: the containers did not start"
	podman logs "$UP" 2>&1 | tail -20
	podman logs "$SITE" 2>&1 | tail -20
	exit 1
fi

echo "== GitHub answers"
check "200 from the upstream" test "$(get /appcast.xml)" = 200
check "the upstream's feed" body_has "<title>v1</title>"
check "Cache-Control of the proxy" header_is Cache-Control "public, max-age=900"
check "Content-Type of a feed" header_is Content-Type "application/xml; charset=utf-8"
check "not marked as a copy" no_header X-Macterm-Feed
check "feed-copy.sh keeps a copy" wait_for has_copy

echo "== One 503"
up "/_mode?fail=1"
before="$(count)"
check "200 after a retry" test "$(get /appcast.xml)" = 200
check "the upstream's feed, not the copy" no_header X-Macterm-Feed
check "two requests to the upstream" test "$(($(count) - before))" = 2
up "/_mode?fail=1"
before="$(count)"
check "a notes page: 200 after a retry" test "$(get /notes/v1.html)" = 200
check "a notes page: two requests" test "$(($(count) - before))" = 2

echo "== A new release while GitHub answers"
up "/_feed?version=2"
check "200" test "$(get /appcast.xml)" = 200
check "the new feed at once" body_has "<title>v2</title>"
check "the copy follows" wait_for copy_has "<title>v2</title>"

echo "== GitHub answers 503 for a long time"
up "/_mode?fail=all"
before="$(count)"
check "200 from the copy" test "$(get /appcast.xml)" = 200
check "three requests to the upstream" test "$(($(count) - before))" = 3
check "the last good feed" body_has "<title>v2</title>"
check "marked as a copy" header_is X-Macterm-Feed copy
check "the copy is not cached" header_is Cache-Control no-store
check "Content-Type of a feed" header_is Content-Type "application/xml; charset=utf-8"
check "no Server header" no_header Server
check "a notes page has no copy: 503" test "$(get /notes/v2.html)" = 503
check "the error is not cached" header_is Cache-Control no-store
sleep 2
check "the copy stays while GitHub fails" copy_has "<title>v2</title>"

echo "== GitHub closes the connection"
up "/_mode?fail=close"
before="$(count)"
check "200 from the copy" test "$(get /appcast.xml)" = 200
check "three requests to the upstream" test "$(($(count) - before))" = 3
check "marked as a copy" header_is X-Macterm-Feed copy
check "the last good feed" body_has "<title>v2</title>"

echo "== GitHub does not answer"
up "/_mode?fail=hang"
before="$(count)"
start="$(date +%s)"
check "200 from the copy" test "$(get /appcast.xml)" = 200
check "in less than 20 s (3 tries of 5 s)" test "$(($(date +%s) - start))" -lt 20
check "three requests to the upstream" test "$(($(count) - before))" = 3
check "marked as a copy" header_is X-Macterm-Feed copy

echo "== GitHub answers 429"
up "/_mode?fail=429"
before="$(count)"
check "200 from the copy" test "$(get /appcast.xml)" = 200
check "three requests to the upstream" test "$(($(count) - before))" = 3
check "marked as a copy" header_is X-Macterm-Feed copy

echo "== GitHub answers again, with a newer feed"
up "/_feed?version=3"
up "/_mode?fail=0"
check "200" test "$(get /appcast.xml)" = 200
check "the newer feed, not the copy" body_has "<title>v3</title>"
check "not marked as a copy" no_header X-Macterm-Feed

echo "== feed-copy.sh stops"
check "the copy follows" wait_for copy_has "<title>v3</title>"
podman exec "$SITE" pkill -f /usr/local/bin/feed-copy
check "serve.sh deletes the copy" wait_for no_copy
check "and starts feed-copy.sh again" wait_for has_copy

echo "== The copy is 30 minutes old"
up "/_mode?fail=all"
podman exec "$SITE" touch -d "@$(($(date +%s) - 30 * 60 - 5))" /tmp/feed/appcast.xml
check "feed-copy.sh deletes it" wait_for no_copy
check "the error goes to the client: 503" test "$(get /appcast.xml)" = 503
check "not marked as a copy" no_header X-Macterm-Feed

echo "== Caddy's log"
no_matcher_error() { ! podman logs "$SITE" 2>&1 | grep -q "evaluating expression\|error matching request"; }
check "no error of a matcher (it would turn off a retry)" no_matcher_error

echo
if [ "$failures" -gt 0 ]; then
	echo "feed-fallback: $failures failed"
	podman logs "$SITE" 2>&1 | tail -20
	exit 1
fi
echo "feed-fallback: all passed"
