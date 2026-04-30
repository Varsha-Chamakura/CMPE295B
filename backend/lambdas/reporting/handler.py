"""
Reporting Lambda — aggregates sessions and extractions into dashboard data.
"""

import sys, os, json
from collections import defaultdict

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "../.."))

from shared.db import get_sessions, get_extraction, get_client_stats, get_clients_for_coach, get_user


def _compute_stats(sessions, extractions):
    """Compute aggregated stats from sessions and extractions."""
    total = len(sessions)
    if total == 0:
        return {"adherencePercent": 0, "completionPercent": 0, "streakDays": 0}

    all_goals = []
    sentiment_totals = defaultdict(float)
    for ext in extractions:
        all_goals.extend(ext.get("goals", []))
        s = ext.get("sentiment", {})
        for k in ("positive", "neutral", "negative"):
            sentiment_totals[k] += s.get(k, 0)

    completed = sum(1 for g in all_goals if g.get("status") == "completed")
    total_goals = len(all_goals)
    completion_pct = round((completed / total_goals * 100) if total_goals else 0)
    adherence_pct = round((len([s for s in sessions if s["status"] == "completed"]) / total) * 100)

    return {
        "adherencePercent": adherence_pct,
        "completionPercent": completion_pct,
        "totalGoals": total_goals,
        "completedGoals": completed,
        "avgSentiment": {k: round(v / len(extractions), 2) for k, v in sentiment_totals.items()} if extractions else {},
    }


def handler(event, context=None):
    """
    Lambda handler entry point.
    event: dict with 'client_id' key, optional 'coach_id'.
    """
    client_id = (
        event.get("client_id")
        or event.get("pathParameters", {}).get("client_id")
    )
    coach_id = event.get("coach_id") or event.get("pathParameters", {}).get("coach_id")

    print(f"[reporting] client_id={client_id} coach_id={coach_id}")

    try:
        # ── Single client dashboard ──────────────────────────────────────────
        if client_id:
            stats = get_client_stats(client_id)
            sessions = get_sessions(client_id)
            extractions = [get_extraction(s["_id"]) for s in sessions if get_extraction(s["_id"])]
            computed = _compute_stats(sessions, extractions)

            payload = {**(stats or {}), **computed, "sessions": sessions}
            return {
                "statusCode": 200,
                "body": json.dumps(payload, default=str),
            }

        # ── Coach roster ─────────────────────────────────────────────────────
        if coach_id:
            clients = get_clients_for_coach(coach_id)
            roster = []
            for c in clients:
                cid = c["_id"]
                cstats = get_client_stats(cid) or {}
                roster.append({**c, "stats": cstats})
            return {
                "statusCode": 200,
                "body": json.dumps(roster, default=str),
            }

        return {"statusCode": 400, "body": json.dumps({"error": "Missing client_id or coach_id"})}

    except Exception as e:
        print(f"[reporting] Error: {e}")
        import traceback
        traceback.print_exc()
        return {"statusCode": 500, "body": json.dumps({"error": str(e)})}
