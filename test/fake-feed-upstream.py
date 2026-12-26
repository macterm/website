# A false raw.githubusercontent.com for test/feed-fallback.sh. It serves the
# feed paths that the Caddyfile asks for, and a test sets how it fails:
#
#   POST /_mode?fail=N      the next N feed requests answer 503 (the ones of
#                           feed-copy.sh do not count, see /_count)
#   POST /_mode?fail=all    every feed request answers 503
#   POST /_mode?fail=close  every feed request closes the connection, no answer
#   POST /_mode?fail=hang   every feed request waits 20 s, then closes
#   POST /_mode?fail=429    every feed request answers 429
#   POST /_mode?fail=0      every feed request answers 200
#   POST /_feed?version=V   the appcast now names version V
#   GET  /_count            the number of feed requests so far, without the
#                           ones of feed-copy.sh (X-Macterm-Feed-Refresh)
import socket
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlparse

PREFIX = "/macterm/appcast/main"
state = {"fail": 0, "mode": None, "version": "1", "count": 0}


class Handler(BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def send(self, status, body, content_type="text/plain"):
        data = body.encode()
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_POST(self):
        url = urlparse(self.path)
        query = parse_qs(url.query)
        if url.path == "/_mode":
            fail = query["fail"][0]
            state["mode"] = fail if fail in ("all", "close", "hang", "429") else None
            state["fail"] = int(fail) if fail.isdigit() else 0
            return self.send(200, "ok")
        if url.path == "/_feed":
            state["version"] = query["version"][0]
            return self.send(200, "ok")
        self.send(404, "no")

    def do_GET(self):
        url = urlparse(self.path)
        if url.path == "/_count":
            return self.send(200, str(state["count"]))
        if not url.path.startswith(PREFIX + "/"):
            return self.send(404, "no")
        client = not self.headers.get("X-Macterm-Feed-Refresh")
        if client:
            state["count"] += 1
        mode = state["mode"]
        if mode == "hang":
            time.sleep(20)
        if mode in ("close", "hang"):
            self.connection.shutdown(socket.SHUT_RDWR)
            self.close_connection = True
            return
        if mode == "all":
            return self.send(503, "Service Unavailable")
        if mode == "429":
            return self.send(429, "Too Many Requests")
        if client and state["fail"] > 0:
            state["fail"] -= 1
            return self.send(503, "Service Unavailable")
        path = url.path[len(PREFIX):]
        if path == "/appcast.xml":
            version = state["version"]
            return self.send(200, f'<?xml version="1.0"?>\n<rss><channel><item><title>v{version}</title></item></channel></rss>\n')
        if path.startswith("/notes/"):
            return self.send(200, "<html><body>notes</body></html>\n")
        self.send(404, "404: Not Found")


ThreadingHTTPServer(("0.0.0.0", 8080), Handler).serve_forever()
