"""
server.py — Programmatic server entry point.

Run with:
    python server.py

Supports graceful shutdown on CTRL+C (SIGINT) and SIGTERM.
Uvicorn completes all in-flight requests before exiting.
"""

import sys

import uvicorn
from art import text2art
from colorama import Fore, Style, init

init(autoreset=True)

HOST = "0.0.0.0"
PORT = 8000


def print_banner() -> None:
    banner = text2art("Customer  API", font="small")
    separator = Fore.CYAN + Style.BRIGHT + "─" * 56

    print()
    print(Fore.CYAN + Style.BRIGHT + banner)
    print(separator)
    print(Fore.GREEN  + Style.BRIGHT + "  Customer Management REST API")
    print(separator)
    print(Fore.WHITE  + "  Version   :  0.1.0")
    print(Fore.WHITE  + "  Framework :  FastAPI  +  Uvicorn")
    print(Fore.WHITE  + "  Python    :  3.12")
    print(separator)
    print(Fore.YELLOW + f"  Server    :  http://{HOST}:{PORT}")
    print(Fore.YELLOW + f"  Swagger   :  http://localhost:{PORT}/docs")
    print(Fore.YELLOW + f"  ReDoc     :  http://localhost:{PORT}/redoc")
    print(Fore.YELLOW + f"  OpenAPI   :  http://localhost:{PORT}/openapi.json")
    print(separator)
    print(Fore.WHITE  + "  Press  CTRL+C  to stop the server")
    print(separator)
    print()


if __name__ == "__main__":
    print_banner()

    config = uvicorn.Config("app.main:app", host=HOST, port=PORT, reload=False)
    server = uvicorn.Server(config)

    try:
        server.run()
    except KeyboardInterrupt:
        # CTRL+C on Windows can surface here; uvicorn has already cleaned up.
        pass
    except Exception as exc:  # noqa: BLE001
        print()
        print(Fore.RED + Style.BRIGHT + f"  Startup error: {exc}")
        print()
        sys.exit(1)

    # server.started is True only if uvicorn successfully bound to the port.
    # If the app failed to import / load, it remains False and we surface that.
    if server.started:
        print()
        print(Fore.GREEN + Style.BRIGHT + "  Server stopped. Shutting down gracefully... Goodbye!")
        print()
        sys.exit(0)
    else:
        print()
        print(Fore.RED + Style.BRIGHT + "  Server failed to start. See the error details above.")
        print()
        sys.exit(1)
