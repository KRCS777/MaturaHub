"""Prosty lokalny serwer HTTP dla szkieletu MaturaHub (tylko biblioteka standardowa)."""

from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
import sys

HOST = "127.0.0.1"
PORT = int(os.environ.get("PORT", "8000"))
ROOT_DIR = os.path.dirname(os.path.abspath(__file__))


class MaturaHubHandler(SimpleHTTPRequestHandler):
    """Serwer plików statycznych z wyłączonym cache w trybie deweloperskim."""

    def end_headers(self) -> None:
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


def main() -> int:
    handler = partial(MaturaHubHandler, directory=ROOT_DIR)
    server = ThreadingHTTPServer((HOST, PORT), handler)
    print(f"MaturaHub działa pod adresem: http://{HOST}:{PORT}")
    print("Aby zatrzymać serwer, naciśnij Ctrl+C.")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nZamykanie serwera MaturaHub...")
    finally:
        server.server_close()
    return 0


if __name__ == "__main__":
    sys.exit(main())
