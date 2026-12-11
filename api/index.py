"""Vercel entrypoint.

Vercel loads the WSGI application from this file. The Django project itself
lives in backend/, which is added to the import path below so the same code
runs locally with `manage.py runserver` and on Vercel as a Function.
"""

import os
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "backend"))

# Vercel Functions can only write to /tmp, so the SQLite database is built
# there on the first request (see backend/portfolio/apps.py).
os.environ.setdefault("PORTFOLIO_DB", "/tmp/portfolio.sqlite3")
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")

from config.wsgi import application  # noqa: E402

app = application
