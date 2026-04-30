"""
Database helper.
- If MONGODB_URI is set: uses pymongo to connect to MongoDB Atlas.
- Otherwise: uses in-memory dicts loaded from seed data.
"""

import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))

from shared.config import MONGODB_URI, USE_MOCK

_mongo_db = None
_mock_db = None


def _get_mongo():
    global _mongo_db
    if _mongo_db is None:
        import pymongo
        client = pymongo.MongoClient(MONGODB_URI)
        _mongo_db = client["fittrack"]
        print("[db] Connected to MongoDB Atlas")
    return _mongo_db


def _get_mock():
    global _mock_db
    if _mock_db is None:
        from seed.seed_data import get_seed_data
        _mock_db = get_seed_data()
        print("[db] Using in-memory mock database")
    return _mock_db


# ─── Users ────────────────────────────────────────────────────────────────────

def get_user(user_id):
    if USE_MOCK:
        return _get_mock()["users"].get(user_id)
    return _get_mongo().users.find_one({"_id": user_id})


def get_user_by_email(email):
    if USE_MOCK:
        for u in _get_mock()["users"].values():
            if u["email"].lower() == email.lower():
                return u
        return None
    return _get_mongo().users.find_one({"email": email})


def get_clients_for_coach(coach_id):
    if USE_MOCK:
        return [u for u in _get_mock()["users"].values()
                if u.get("role") == "client" and u.get("coachId") == coach_id]
    return list(_get_mongo().users.find({"role": "client", "coachId": coach_id}))


# ─── Sessions ─────────────────────────────────────────────────────────────────

def get_sessions(client_id):
    if USE_MOCK:
        return [s for s in _get_mock()["sessions"] if s["clientId"] == client_id]
    return list(_get_mongo().sessions.find({"clientId": client_id}))


def get_session(session_id):
    if USE_MOCK:
        for s in _get_mock()["sessions"]:
            if s["_id"] == session_id:
                return s
        return None
    return _get_mongo().sessions.find_one({"_id": session_id})


def save_session(session):
    if USE_MOCK:
        mock = _get_mock()
        # Update if exists, else append
        for i, s in enumerate(mock["sessions"]):
            if s["_id"] == session["_id"]:
                mock["sessions"][i] = session
                return
        mock["sessions"].append(session)
    else:
        _get_mongo().sessions.replace_one({"_id": session["_id"]}, session, upsert=True)


# ─── Extractions ──────────────────────────────────────────────────────────────

def get_extraction(session_id):
    if USE_MOCK:
        return _get_mock()["extractions"].get(session_id)
    return _get_mongo().extractions.find_one({"sessionId": session_id})


def save_extraction(extraction):
    sid = extraction["sessionId"]
    if USE_MOCK:
        _get_mock()["extractions"][sid] = extraction
    else:
        _get_mongo().extractions.replace_one({"sessionId": sid}, extraction, upsert=True)


# ─── Client stats ─────────────────────────────────────────────────────────────

def get_client_stats(client_id):
    if USE_MOCK:
        return _get_mock()["client_stats"].get(client_id)
    return _get_mongo().client_stats.find_one({"clientId": client_id})


def save_client_stats(stats):
    cid = stats["clientId"]
    if USE_MOCK:
        _get_mock()["client_stats"][cid] = stats
    else:
        _get_mongo().client_stats.replace_one({"clientId": cid}, stats, upsert=True)
