"""
Auth helper.
- If FIREBASE_SERVICE_ACCOUNT is set: verifies real Firebase JWT tokens.
- Otherwise: accepts mock tokens in format "mock_token_<user_id>".
"""

import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))

from shared.config import FIREBASE_SERVICE_ACCOUNT, USE_MOCK

_firebase_app = None


def _init_firebase():
    global _firebase_app
    if _firebase_app is None:
        import firebase_admin
        from firebase_admin import credentials
        import json
        cred = credentials.Certificate(json.loads(FIREBASE_SERVICE_ACCOUNT))
        _firebase_app = firebase_admin.initialize_app(cred)
    return _firebase_app


def verify_token(token):
    """
    Verify an auth token and return a user dict, or None if invalid.
    """
    if not token:
        return None

    if USE_MOCK or not FIREBASE_SERVICE_ACCOUNT:
        # Mock token format: "mock_token_<user_id>" or "Bearer mock_token_<user_id>"
        raw = token.replace("Bearer ", "").strip()
        if raw.startswith("mock_token_"):
            user_id = raw[len("mock_token_"):]
            from shared.db import get_user
            return get_user(user_id)
        # Also accept plain user IDs during development
        from shared.db import get_user
        return get_user(raw)

    # Real Firebase verification
    try:
        from firebase_admin import auth
        _init_firebase()
        bearer = token.replace("Bearer ", "").strip()
        decoded = auth.verify_id_token(bearer)
        from shared.db import get_user_by_email
        return get_user_by_email(decoded.get("email", ""))
    except Exception as e:
        print(f"[auth] Token verification failed: {e}")
        return None


def require_auth(f):
    """Flask decorator that injects the current user or returns 401."""
    from functools import wraps
    from flask import request, jsonify

    @wraps(f)
    def decorated(*args, **kwargs):
        token = request.headers.get("Authorization", "")
        user = verify_token(token)
        if not user:
            return jsonify({"error": "Unauthorized"}), 401
        return f(user, *args, **kwargs)

    return decorated
