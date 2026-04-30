"""
Seed data for FitTrack.
Mirrors the frontend mockData.js so both sides are in sync.
Run standalone: python seed_data.py
Or import get_seed_data() to use as in-memory mock DB.
"""

from datetime import datetime, timezone

USERS = {
    "coach_1": {
        "_id": "coach_1",
        "name": "Coach Alex",
        "email": "alex@fittrack.com",
        "role": "coach",
    },
    "client_1": {
        "_id": "client_1",
        "name": "Alice Johnson",
        "email": "alice@email.com",
        "role": "client",
        "coachId": "coach_1",
    },
    "client_2": {
        "_id": "client_2",
        "name": "Bob Smith",
        "email": "bob@email.com",
        "role": "client",
        "coachId": "coach_1",
    },
    "client_3": {
        "_id": "client_3",
        "name": "Eve Martinez",
        "email": "eve@email.com",
        "role": "client",
        "coachId": "coach_1",
    },
}

SESSIONS = [
    {
        "_id": "session_1", "clientId": "client_1", "coachId": "coach_1",
        "date": "2026-03-11T10:00:00Z", "duration": 45, "status": "completed",
        "transcriptSummary": "Alice discussed her cardio routine. She wants to increase running frequency and manage knee soreness during travel.",
        "rawTranscript": "Coach: How has your cardio routine been this week? Alice: I managed two runs but knee was sore. Coach: Let's set a target of three sessions...",
    },
    {
        "_id": "session_2", "clientId": "client_1", "coachId": "coach_1",
        "date": "2026-03-18T10:00:00Z", "duration": 50, "status": "completed",
        "transcriptSummary": "Alice reported improved adherence. She completed 2 out of 3 cardio sessions and identified hotel gym as a viable option.",
        "rawTranscript": "Coach: Great progress this week Alice! Alice: Yes, I used the hotel gym twice. Coach: Perfect, let's keep that up...",
    },
    {
        "_id": "session_3", "clientId": "client_1", "coachId": "coach_1",
        "date": "2026-03-25T10:00:00Z", "duration": 40, "status": "completed",
        "transcriptSummary": "Alice hit her weekly step goal. She struggled with strength sessions due to a busy travel schedule.",
        "rawTranscript": "Alice: I hit 7k steps every day! But I missed both strength sessions. Coach: That's okay, let's try bodyweight options while traveling...",
    },
    {
        "_id": "session_4", "clientId": "client_2", "coachId": "coach_1",
        "date": "2026-03-12T14:00:00Z", "duration": 35, "status": "completed",
        "transcriptSummary": "Bob discussed his weight loss goal. He is motivated but having trouble maintaining consistency on weekends.",
        "rawTranscript": "Bob: I want to lose 10 pounds by June. Coach: That's a great goal. Let's start with daily steps and weekday discipline...",
    },
    {
        "_id": "session_5", "clientId": "client_2", "coachId": "coach_1",
        "date": "2026-03-26T14:00:00Z", "duration": 40, "status": "completed",
        "transcriptSummary": "Bob missed 2 sessions this week. Discussed stress at work as a barrier. Created a simplified 20-min home workout plan.",
        "rawTranscript": "Bob: Work has been really stressful. I just can't find the energy. Coach: Let's simplify. 20 minutes in the morning, no equipment...",
    },
    {
        "_id": "session_6", "clientId": "client_3", "coachId": "coach_1",
        "date": "2026-03-14T09:00:00Z", "duration": 55, "status": "completed",
        "transcriptSummary": "Eve is making excellent progress. She exceeded her step goal and completed all strength sessions. Discussed adding HIIT.",
        "rawTranscript": "Eve: I did all three cardio sessions and both strength sessions! Coach: Amazing, you're ready to add HIIT. Let's set that up...",
    },
    {
        "_id": "session_7", "clientId": "client_3", "coachId": "coach_1",
        "date": "2026-04-01T09:00:00Z", "duration": 50, "status": "completed",
        "transcriptSummary": "Eve added 2x HIIT sessions successfully. She wants to set a 5K goal for next month and is on track with nutrition.",
        "rawTranscript": "Eve: The HIIT sessions are great! I want to run a 5K next month. Coach: You're ready for it. Let's pick a race and build a plan...",
    },
]

EXTRACTIONS = {
    "session_1": {
        "sessionId": "session_1",
        "goals": [
            {"text": "Run 3x per week for 30 min", "status": "in_progress", "dueDate": "2026-03-17"},
            {"text": "2x Strength sessions per week", "status": "new", "dueDate": "2026-03-17"},
            {"text": "Average 7,000 steps daily", "status": "in_progress", "dueDate": "2026-03-17"},
        ],
        "sentiment": {"positive": 0.6, "neutral": 0.3, "negative": 0.1},
        "summary": "Alice discussed her cardio routine and set a new goal to run 3x per week. She identified knee soreness and travel schedule as barriers. Action plan focuses on HIIT sessions on Tue/Thu and a Saturday walk.",
        "barriers": ["travel schedule", "knee soreness"],
        "actionItems": ["Tue/Thu HIIT sessions", "Saturday 45-min walk", "Hotel gym cardio as backup"],
        "lifestyleNotes": ["Prefers morning workouts", "Adapting to hotel gym", "Travels 2 weeks/month"],
    },
    "session_2": {
        "sessionId": "session_2",
        "goals": [
            {"text": "Run 3x per week for 30 min", "status": "in_progress", "dueDate": "2026-03-24"},
            {"text": "2x Strength sessions per week", "status": "in_progress", "dueDate": "2026-03-24"},
            {"text": "Average 7,000 steps daily", "status": "completed", "dueDate": "2026-03-24"},
        ],
        "sentiment": {"positive": 0.7, "neutral": 0.25, "negative": 0.05},
        "summary": "Alice reported improved adherence this week. She used the hotel gym effectively and completed her step goal every day.",
        "barriers": ["tight work schedule"],
        "actionItems": ["Continue hotel gym routine", "Add 10-min stretch post-cardio"],
        "lifestyleNotes": ["Responds well to flexible scheduling", "Prefers video call check-ins"],
    },
    "session_3": {
        "sessionId": "session_3",
        "goals": [
            {"text": "Run 3x per week for 30 min", "status": "in_progress", "dueDate": "2026-03-31"},
            {"text": "2x Strength sessions per week", "status": "missed", "dueDate": "2026-03-31"},
            {"text": "Average 7,000 steps daily", "status": "completed", "dueDate": "2026-03-31"},
        ],
        "sentiment": {"positive": 0.55, "neutral": 0.35, "negative": 0.1},
        "summary": "Alice hit her daily step goal but missed strength sessions due to travel. Coach adjusted plan to bodyweight-only workouts during travel weeks.",
        "barriers": ["travel", "no access to weights"],
        "actionItems": ["Bodyweight routine for travel weeks", "Resistance bands purchase"],
        "lifestyleNotes": ["Needs equipment-free options when traveling", "Responds well to short workouts"],
    },
    "session_4": {
        "sessionId": "session_4",
        "goals": [
            {"text": "Lose 10 lbs in 3 months", "status": "in_progress", "dueDate": "2026-06-12"},
            {"text": "Walk 5,000 steps daily", "status": "in_progress", "dueDate": "2026-03-19"},
            {"text": "No alcohol on weekdays", "status": "new", "dueDate": "2026-03-19"},
        ],
        "sentiment": {"positive": 0.5, "neutral": 0.35, "negative": 0.15},
        "summary": "Bob is motivated about weight loss but struggling with weekend consistency. Set step goal and dietary habit as first milestones.",
        "barriers": ["weekend social eating", "lack of routine"],
        "actionItems": ["Morning 15-min walk before work", "Meal prep on Sundays"],
        "lifestyleNotes": ["Desk job, sedentary 8hrs/day", "Social events on weekends"],
    },
    "session_5": {
        "sessionId": "session_5",
        "goals": [
            {"text": "Lose 10 lbs in 3 months", "status": "in_progress", "dueDate": "2026-06-26"},
            {"text": "20-min home workout 3x/week", "status": "new", "dueDate": "2026-04-01"},
            {"text": "Walk 5,000 steps daily", "status": "in_progress", "dueDate": "2026-04-01"},
        ],
        "sentiment": {"positive": 0.35, "neutral": 0.4, "negative": 0.25},
        "summary": "Bob missed sessions due to work stress. Simplified the plan with a 20-min home workout requiring no equipment. Goal remains on track.",
        "barriers": ["work stress", "low energy in evenings"],
        "actionItems": ["20-min morning home workout", "Lunchtime walk", "Sleep by 11pm"],
        "lifestyleNotes": ["High stress job", "Needs shorter workouts", "Morning might work better"],
    },
    "session_6": {
        "sessionId": "session_6",
        "goals": [
            {"text": "3x Cardio sessions per week", "status": "completed", "dueDate": "2026-03-21"},
            {"text": "2x Full-body strength per week", "status": "completed", "dueDate": "2026-03-21"},
            {"text": "Average 10,000 steps daily", "status": "completed", "dueDate": "2026-03-21"},
        ],
        "sentiment": {"positive": 0.85, "neutral": 0.1, "negative": 0.05},
        "summary": "Eve is exceeding expectations across all metrics. She completed every goal and is ready to add HIIT sessions to her routine.",
        "barriers": [],
        "actionItems": ["Add 2x 20-min HIIT sessions", "Track heart rate zones", "Set 5K race goal"],
        "lifestyleNotes": ["Highly motivated", "Prefers group or competitive settings", "Morning exerciser"],
    },
    "session_7": {
        "sessionId": "session_7",
        "goals": [
            {"text": "2x HIIT sessions per week", "status": "completed", "dueDate": "2026-04-07"},
            {"text": "Run a 5K in under 35 min", "status": "new", "dueDate": "2026-05-01"},
            {"text": "Average 10,000 steps daily", "status": "in_progress", "dueDate": "2026-04-07"},
        ],
        "sentiment": {"positive": 0.9, "neutral": 0.08, "negative": 0.02},
        "summary": "Eve added HIIT sessions successfully and is motivated by her progress. Set a 5K race goal for next month as a milestone.",
        "barriers": ["minor shin splints starting"],
        "actionItems": ["Register for local 5K race", "Add foam rolling routine", "Increase protein intake"],
        "lifestyleNotes": ["Competitive personality", "Thrives on measurable goals", "Considers nutrition coaching"],
    },
}

CLIENT_STATS = {
    "client_1": {
        "clientId": "client_1",
        "adherencePercent": 78,
        "completionPercent": 67,
        "streakDays": 5,
        "sessionsPerWeek": 1,
        "adherenceTrend": [
            {"week": "W1", "value": 55}, {"week": "W2", "value": 62},
            {"week": "W3", "value": 70}, {"week": "W4", "value": 75},
            {"week": "W5", "value": 72}, {"week": "W6", "value": 78},
        ],
        "currentGoals": [
            {"text": "3x Cardio 30m", "dueLabel": "Due: Sun"},
            {"text": "2x Strength A", "dueLabel": "Due: Sat"},
            {"text": "7k steps avg", "dueLabel": "Due: Daily"},
        ],
        "recentBarriers": ["travel schedule", "knee soreness"],
        "recentActionItems": ["Tue/Thu HIIT sessions", "Saturday 45-min walk", "Hotel gym cardio as backup"],
        "upcomingActivities": [
            {"label": "HIIT Session", "date": "Tue Apr 9, 7:00 AM"},
            {"label": "HIIT Session", "date": "Thu Apr 11, 7:00 AM"},
            {"label": "Long Walk", "date": "Sat Apr 13, 8:00 AM"},
        ],
    },
    "client_2": {
        "clientId": "client_2",
        "adherencePercent": 52,
        "completionPercent": 40,
        "streakDays": 2,
        "sessionsPerWeek": 1,
        "adherenceTrend": [
            {"week": "W1", "value": 60}, {"week": "W2", "value": 55},
            {"week": "W3", "value": 50}, {"week": "W4", "value": 48},
            {"week": "W5", "value": 50}, {"week": "W6", "value": 52},
        ],
        "currentGoals": [
            {"text": "20-min Home Workout", "dueLabel": "Due: Mon/Wed/Fri"},
            {"text": "Walk 5k Steps", "dueLabel": "Due: Daily"},
            {"text": "No alcohol weekdays", "dueLabel": "Due: Daily"},
        ],
        "recentBarriers": ["work stress", "low energy in evenings"],
        "recentActionItems": ["20-min morning home workout", "Lunchtime walk", "Sleep by 11pm"],
        "upcomingActivities": [
            {"label": "Home Workout", "date": "Wed Apr 9, 7:30 AM"},
            {"label": "Lunchtime Walk", "date": "Thu Apr 10, 12:00 PM"},
            {"label": "Home Workout", "date": "Fri Apr 11, 7:30 AM"},
        ],
    },
    "client_3": {
        "clientId": "client_3",
        "adherencePercent": 91,
        "completionPercent": 95,
        "streakDays": 21,
        "sessionsPerWeek": 1,
        "adherenceTrend": [
            {"week": "W1", "value": 80}, {"week": "W2", "value": 83},
            {"week": "W3", "value": 88}, {"week": "W4", "value": 90},
            {"week": "W5", "value": 89}, {"week": "W6", "value": 91},
        ],
        "currentGoals": [
            {"text": "2x HIIT Sessions", "dueLabel": "Due: Tue/Thu"},
            {"text": "10k Steps Daily", "dueLabel": "Due: Daily"},
            {"text": "Train for 5K Race", "dueLabel": "Due: May 1"},
        ],
        "recentBarriers": ["minor shin splints starting"],
        "recentActionItems": ["Register for local 5K race", "Add foam rolling routine", "Increase protein intake"],
        "upcomingActivities": [
            {"label": "HIIT Session", "date": "Tue Apr 9, 6:30 AM"},
            {"label": "HIIT Session", "date": "Thu Apr 11, 6:30 AM"},
            {"label": "5K Training Run", "date": "Sat Apr 13, 7:00 AM"},
        ],
    },
}


def get_seed_data():
    return {
        "users": USERS,
        "sessions": SESSIONS,
        "extractions": EXTRACTIONS,
        "client_stats": CLIENT_STATS,
    }


def seed_mongodb(db):
    """Insert seed data into a real MongoDB database."""
    print("Seeding MongoDB...")
    db.users.drop()
    db.sessions.drop()
    db.extractions.drop()
    db.client_stats.drop()

    db.users.insert_many(list(USERS.values()))
    db.sessions.insert_many(SESSIONS)
    db.extractions.insert_many(list(EXTRACTIONS.values()))
    db.client_stats.insert_many(list(CLIENT_STATS.values()))
    print(f"Seeded: {len(USERS)} users, {len(SESSIONS)} sessions, {len(EXTRACTIONS)} extractions")


if __name__ == "__main__":
    import sys
    sys.path.insert(0, "..")
    from shared.config import MONGODB_URI, USE_MOCK

    if USE_MOCK or not MONGODB_URI:
        print("Mock mode — printing seed data summary:")
        data = get_seed_data()
        print(f"  Users: {len(data['users'])}")
        print(f"  Sessions: {len(data['sessions'])}")
        print(f"  Extractions: {len(data['extractions'])}")
        print(f"  Client stats: {len(data['client_stats'])}")
    else:
        import pymongo
        client = pymongo.MongoClient(MONGODB_URI)
        db = client["fittrack"]
        seed_mongodb(db)
        client.close()
        print("Done.")
