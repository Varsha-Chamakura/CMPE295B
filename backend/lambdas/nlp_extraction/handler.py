"""
NLP Extraction Lambda — runs GPT-4o on a session transcript.
Falls back to mock extraction data when OPENAI_API_KEY is not set.
"""

import sys, os, json

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "../.."))

from shared.db import get_session, get_extraction, save_extraction
from shared.config import OPENAI_API_KEY, USE_MOCK


def _mock_extraction(session_id):
    """Return existing mock extraction if available, or generate a generic one."""
    existing = get_extraction(session_id)
    if existing:
        print(f"[nlp] Returning cached mock extraction for {session_id}")
        return existing

    return {
        "sessionId": session_id,
        "goals": [
            {"text": "Complete 3 workouts this week", "status": "new", "dueDate": None},
        ],
        "sentiment": {"positive": 0.6, "neutral": 0.3, "negative": 0.1},
        "summary": "A coaching session was completed. Goals were discussed and an action plan was set.",
        "barriers": ["time constraints"],
        "actionItems": ["Schedule workouts in calendar"],
        "lifestyleNotes": ["Prefers morning sessions"],
    }


def _extract_with_gpt4o(transcript, session_id):
    """Call GPT-4o with the combined extraction prompt."""
    from openai import OpenAI
    from prompts.extraction_prompts import COMBINED_EXTRACTION_PROMPT, format_prompt

    client = OpenAI(api_key=OPENAI_API_KEY)
    prompt = format_prompt(COMBINED_EXTRACTION_PROMPT, transcript=transcript)

    print(f"[nlp] Calling GPT-4o for session {session_id}...")
    response = client.chat.completions.create(
        model="gpt-4o",
        messages=[{"role": "user", "content": prompt}],
        temperature=0.2,
        response_format={"type": "json_object"},
    )

    raw = response.choices[0].message.content
    result = json.loads(raw)
    result["sessionId"] = session_id
    return result


def handler(event, context=None):
    """
    Lambda handler entry point.
    event: dict with 'session_id' key.
    """
    session_id = event.get("session_id") or event.get("pathParameters", {}).get("session_id")
    print(f"[nlp] Processing session: {session_id}")

    if not session_id:
        return {"statusCode": 400, "body": json.dumps({"error": "Missing session_id"})}

    try:
        session = get_session(session_id)
        if not session:
            return {"statusCode": 404, "body": json.dumps({"error": "Session not found"})}

        transcript = session.get("rawTranscript", "")

        if USE_MOCK or not OPENAI_API_KEY or not transcript:
            extraction = _mock_extraction(session_id)
        else:
            extraction = _extract_with_gpt4o(transcript, session_id)

        save_extraction(extraction)
        print(f"[nlp] Saved extraction for {session_id}")

        return {
            "statusCode": 200,
            "body": json.dumps({
                "message": "Extraction complete",
                "sessionId": session_id,
                "extraction": extraction,
            }),
        }

    except Exception as e:
        print(f"[nlp] Error: {e}")
        import traceback
        traceback.print_exc()
        return {"statusCode": 500, "body": json.dumps({"error": str(e)})}
