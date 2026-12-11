import os

from django.apps import AppConfig
from django.conf import settings


class PortfolioConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "portfolio"


def ensure_database():
    """Build and seed the SQLite database the first time it is needed.

    Vercel Functions run on a read-only filesystem apart from /tmp, so the
    database cannot be created at build time. This runs once per function
    instance, right after Django finishes loading.
    """
    if not os.environ.get("VERCEL"):
        return

    db_path = settings.DATABASES["default"]["NAME"]
    if os.path.exists(db_path):
        return

    from django.core.management import call_command

    call_command("migrate", verbosity=0, interactive=False)
    call_command("loaddata", "seed", verbosity=0)
