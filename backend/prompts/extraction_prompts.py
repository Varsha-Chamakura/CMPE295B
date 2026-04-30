"""GPT-4o prompt templates for FitTrack NLP extraction."""

COMBINED_EXTRACTION_PROMPT = """
You are a fitness coaching AI assistant. Analyze the following coaching session transcript
and extract structured information. Return ONLY valid JSON matching the schema below.

Transcript:
\"\"\"
{transcript}
\"\"\"

Return JSON in this exact format:
{{
  "goals": [
    {{
      "text": "clear, actionable goal statement",
      "status": "new | in_progress | completed | missed",
      "dueDate": "YYYY-MM-DD or null"
    }}
  ],
  "sentiment": {{
    "positive": 0.0,
    "neutral": 0.0,
    "negative": 0.0
  }},
  "summary": "3-5 sentence summary of the session",
  "barriers": ["barrier 1", "barrier 2"],
  "actionItems": ["action 1", "action 2"],
  "lifestyleNotes": ["preference or note 1", "preference or note 2"]
}}

Rules:
- sentiment values must sum to 1.0
- goals should be specific and measurable
- barriers are obstacles the client mentioned
- actionItems are concrete next steps agreed upon
- lifestyleNotes are preferences, habits, or context about the client
"""

GOAL_EXTRACTION_PROMPT = """
You are a fitness coaching AI. Extract all health and fitness goals from this transcript.
Return ONLY a JSON array of goal objects.

Transcript:
\"\"\"
{transcript}
\"\"\"

Return JSON array:
[
  {{
    "text": "specific measurable goal",
    "status": "new | in_progress | completed | missed",
    "dueDate": "YYYY-MM-DD or null"
  }}
]
"""

SENTIMENT_PROMPT = """
Analyze the emotional tone of this fitness coaching session transcript.
Return ONLY a JSON object with sentiment scores that sum to 1.0.

Transcript:
\"\"\"
{transcript}
\"\"\"

Return JSON:
{{
  "positive": 0.0,
  "neutral": 0.0,
  "negative": 0.0
}}

Consider: client motivation, frustration, confidence, and overall emotional state.
"""

SESSION_SUMMARY_PROMPT = """
You are a fitness coaching assistant. Write a concise 3-5 sentence summary of this
coaching session. Focus on key topics discussed, goals set or updated, and any
important decisions made.

Transcript:
\"\"\"
{transcript}
\"\"\"

Return only the summary text, no JSON.
"""


def format_prompt(template, **kwargs):
    """Fill a prompt template with variables."""
    return template.format(**kwargs)
