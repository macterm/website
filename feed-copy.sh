#!/bin/sh
# Keeps the last good copy of the update feed for the Caddyfile's feed_copy
# rule, which serves it only when GitHub fails after the retries. The
# Caddyfile explains the rule and the 30-minute limit.
#
# It gets /appcast.xml through Caddy on this container, so the path to the
# feed is written in one place (the Caddyfile). X-Macterm-Feed-Refresh tells
# Caddy to send GitHub's answer or the error, never the copy, so an old copy
# is never copied again and its age stays true.
#
# Only a whole feed replaces the copy: its last bytes must have </rss>. The
# new file goes in with a rename, so Caddy never reads half a file.
#
# serve.sh starts it again if it stops.
set -u

dir="${FEED_COPY_DIR:-/tmp/feed}"
base="http://127.0.0.1:${PORT:-3000}"
interval="${FEED_COPY_INTERVAL:-60}"

mkdir -p "$dir" || exit 1

# The first copy as soon as Caddy listens, not one loop later.
until wget -q -T 2 -O /dev/null "$base/healthz" 2>/dev/null; do
	sleep 1
done

while :; do
	if wget -q -T 15 --header "X-Macterm-Feed-Refresh: 1" -O "$dir/.appcast.xml.new" "$base/appcast.xml" \
		&& tail -c 64 "$dir/.appcast.xml.new" | grep -q '</rss>'; then
		mv -f "$dir/.appcast.xml.new" "$dir/appcast.xml"
	else
		rm -f "$dir/.appcast.xml.new"
	fi
	# BusyBox `-mmin +29` matches a file that is 30 full minutes old.
	find "$dir" -maxdepth 1 -name appcast.xml -mmin +29 -delete
	sleep "$interval"
done
