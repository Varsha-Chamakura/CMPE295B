"""
local_server.py — Flask wrapper to test Lambda handlers as REST endpoints.

Run:  python local_server.py
API:  http://localhost:5000/api/...
"""

import sys, os, json
sys.path.insert(0, os.path.dirname(__file__))

from flask import Flask, request, jsonify
from flask_cors import CORS

from shared.config import PORT, DEBUG
from shared.db import (
    get_user_by_email, get_user, get_session,
    get_sessions, get_extraction, get_client_stats, get_clients_for_coach,
)
from shared.auth import verify_token

app = Flask(__name__)
CORS(app, origins=["http://localhost:3000"])


def _json_response(lambda_result):
    """Convert a Lambda-style {statusCode, body} to a Flask response."""
    code = lambda_result.get("statusCode", 200)
    body = lambda_result.get("body", "{}")
    data = json.loads(body) if isinstance(body, str) else body
    return jsonify(data), code


def _get_current_user():
    token = request.headers.get("Authorization", "")
    return verify_token(token)


# ─── Auth ─────────────────────────────────────────────────────────────────────

@app.post("/api/login")
def login():
    data = request.get_json(force=True) or {}
    email = data.get("email", "")
    user = get_user_by_email(email)
    if not user:
        return jsonify({"error": "User not found"}), 404
    return jsonify(user)


# ─── Webhook ──────────────────────────────────────────────────────────────────

@app.post("/api/webhook/recall")
def webhook_recall():
    from lambdas.ingestion.handler import handler
    body = request.get_json(force=True) or {}
    result = handler({"body": body})
    return _json_response(result)


# ─── NLP Extraction ───────────────────────────────────────────────────────────

@app.post("/api/extract/<session_id>")
def extract(session_id):
    from lambdas.nlp_extraction.handler import handler
    result = handler({"session_id": session_id})
    return _json_response(result)


# ─── Dashboard & Client data ──────────────────────────────────────────────────

@app.get("/api/dashboard/<client_id>")
def dashboard(client_id):
    from lambdas.reporting.handler import handler
    result = handler({"client_id": client_id})
    return _json_response(result)


@app.get("/api/goals/<client_id>")
def goals(client_id):
    stats = get_client_stats(client_id)
    if not stats:
        return jsonify([])
    return jsonify(stats.get("currentGoals", []))


@app.get("/api/sessions/<client_id>")
def sessions(client_id):
    return jsonify(get_sessions(client_id))


@app.get("/api/session/<session_id>")
def session_detail(session_id):
    sess = get_session(session_id)
    if not sess:
        return jsonify({"error": "Not found"}), 404
    extraction = get_extraction(session_id)
    return jsonify({"session": sess, "extraction": extraction})


# ─── Coach ────────────────────────────────────────────────────────────────────

@app.get("/api/coach/<coach_id>/clients")
def coach_clients(coach_id):
    from lambdas.reporting.handler import handler
    result = handler({"coach_id": coach_id})
    return _json_response(result)


# ─── Health check ─────────────────────────────────────────────────────────────

@app.get("/api/health")
def health():
    from shared.config import USE_MOCK
    return jsonify({"status": "ok", "mock": USE_MOCK})


if __name__ == "__main__":
    print(f"[server] Starting FitTrack local server on http://localhost:{PORT}")
    app.run(host="0.0.0.0", port=PORT, debug=DEBUG)
