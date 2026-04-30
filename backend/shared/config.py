import os

# ─── Cloud credentials ────────────────────────────────────────────────────────
MONGODB_URI = os.getenv("MONGODB_URI", "")
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY", "")
FIREBASE_SERVICE_ACCOUNT = os.getenv("FIREBASE_SERVICE_ACCOUNT", "")

# ─── App settings ─────────────────────────────────────────────────────────────
PORT = int(os.getenv("PORT", 5000))
DEBUG = os.getenv("DEBUG", "true").lower() == "true"
RECALL_WEBHOOK_SECRET = os.getenv("RECALL_WEBHOOK_SECRET", "")

# ─── Mock mode: auto-enabled when cloud creds are missing ─────────────────────
USE_MOCK = os.getenv("USE_MOCK", "").lower() != "false" and not (
    MONGODB_URI and OPENAI_API_KEY and FIREBASE_SERVICE_ACCOUNT
)

if USE_MOCK:
    print("[config] Running in MOCK mode — cloud services not configured.")
else:
    print("[config] Running in LIVE mode — cloud services configured.")
