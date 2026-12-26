#!/bin/sh
# The image's start: the copy keeper of the update feed in the background
# (feed-copy.sh), then Caddy in the place of this shell, so Caddy gets the
# container's signals.
#
# Only feed-copy.sh deletes an old copy, and Caddy serves the file at any age.
# So if feed-copy.sh stops (for example, the kernel kills it for memory), the
# loop here deletes the copy and starts it again.
# With a read-only /tmp there is no copy, and the retries of the Caddyfile
# still work.
(
	mkdir -p "${FEED_COPY_DIR:-/tmp/feed}" || exit 0
	while :; do
		/usr/local/bin/feed-copy
		rm -f "${FEED_COPY_DIR:-/tmp/feed}/appcast.xml"
		sleep 5
	done
) &
exec caddy run --config /etc/caddy/Caddyfile --adapter caddyfile
