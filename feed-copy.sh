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
# Only a whole feed replaces the copy: the answer must end with </rss>. The
# new file goes in with a rename, so Caddy never reads half a file.
set -u

dir="${FEED_COPY_DIR:-/tmp/feed}"
url="http://127.0.0.1:${PORT:-3000}/appcast.xml"
interval="${FEED_COPY_INTERVAL:-60}"
max_age_minutes="${FEED_COPY_MAX_AGE_MINUTES:-30}"

mkdir -p "$dir" || exit 1

while :; do
	if wget -q -T 15 --header "X-Macterm-Feed-Refresh: 1" -O "$dir/.appcast.xml.new" "$url" \
		&& grep -q '</rss>' "$dir/.appcast.xml.new"; then
		mv -f "$dir/.appcast.xml.new" "$dir/appcast.xml"
	else
		rm -f "$dir/.appcast.xml.new"
	fi
	find "$dir" -maxdepth 1 -name appcast.xml -mmin "+$max_age_minutes" -delete
	sleep "$interval"
done
