"""
Ingestion Lambda — handles Recall.ai webhook payloads.
Stores raw transcript and triggers NLP extraction.
"""

import sys, os, json, uuid
from datetime import datetime, timezone

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "../.."))

from shared.db import get_session, save_session
from shared.config import USE_MOCK


def _parse_recall_payload(body):
    """
    Parse a Recall.ai webhook payload into a session record.
    Expected fields: meeting_id, participants, transcript (list of chunks),
                     start_time, end_time, duration_seconds.
    """
    meeting_id = body.get("meeting_id") or body.get("id") or str(uuid.uuid4())
    transcript_chunks = body.get("transcript", [])
    participants = body.get("participants", [])
    start_time = body.get("start_time") or datetime.now(timezone.utc).isoformat()
    duration = body.get("duration_seconds", 0) // 60  # convert to minutes

    # Reconstruct full transcript text from chunks
    raw_transcript = "\n".join(
        f"{chunk.get('speaker', 'Unknown')}: {chunk.get('text', '')}"
        for chunk in transcript_chunks
        if chunk.get("text")
    )

    # Try to map participants to known coach/client
    coach_id = body.get("coach_id", "coach_1")
    client_id = body.get("client_id", "client_1")

    return {
        "_id": f"session_{meeting_id}",
        "meetingId": meeting_id,
        "clientId": client_id,
        "coachId": coach_id,
        "date": start_time,
        "duration": duration,
        "status": "completed",
        "rawTranscript": raw_transcript,
        "transcriptSummary": raw_transcript[:200] + "..." if len(raw_transcript) > 200 else raw_transcript,
        "participants": participants,
        "createdAt": datetime.now(timezone.utc).isoformat(),
    }


def handler(event, context=None):
    """
    Lambda handler entry point.
    event: dict with 'body' key containing the Recall.ai webhook JSON.
    """
    print(f"[ingestion] Received event: {json.dumps(event)[:500]}")

    try:
        body = event.get("body", event)
        if isinstance(body, str):
            body = json.loads(body)

        if not body:
            return {"statusCode": 400, "body": json.dumps({"error": "Empty payload"})}

        session = _parse_recall_payload(body)
        save_session(session)
        print(f"[ingestion] Saved session {session['_id']}")

        # Trigger NLP extraction (inline for local; Lambda invocation in prod)
        from lambdas.nlp_extraction.handler import handler as nlp_handler
        nlp_result = nlp_handler({"session_id": session["_id"]}, context)
        print(f"[ingestion] NLP extraction result: {nlp_result.get('statusCode')}")

        return {
            "statusCode": 200,
            "body": json.dumps({
                "message": "Session ingested successfully",
                "sessionId": session["_id"],
            }),
        }

    except Exception as e:
        print(f"[ingestion] Error: {e}")
        import traceback
        traceback.print_exc()
        return {"statusCode": 500, "body": json.dumps({"error": str(e)})}
