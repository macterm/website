#!/bin/sh
# The image's start: the copy keeper of the update feed in the background
# (feed-copy.sh), then Caddy in the place of this shell, so Caddy gets the
# container's signals.
/usr/local/bin/feed-copy &
exec caddy run --config /etc/caddy/Caddyfile --adapter caddyfile
